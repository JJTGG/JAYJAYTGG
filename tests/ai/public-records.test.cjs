const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const aiDirectory = path.resolve(__dirname, "../../lib/ai");
const compilerPath = path.resolve(__dirname, "../../node_modules/typescript/bin/tsc");
const outputDirectory = fs.mkdtempSync(path.join(os.tmpdir(), "ai-public-corpus-"));
const compilerConfigPath = path.join(outputDirectory, "tsconfig.json");

fs.writeFileSync(compilerConfigPath, JSON.stringify({
  compilerOptions: {
    module: "commonjs",
    target: "es2022",
    skipLibCheck: true,
    strict: true,
    rootDir: aiDirectory,
    outDir: outputDirectory
  },
  files: [
    path.join(aiDirectory, "knowledge.ts"),
    path.join(aiDirectory, "public-records.ts")
  ]
}));

execFileSync(process.execPath, [compilerPath, "--project", compilerConfigPath], {
  stdio: "pipe"
});

const {
  publicKnowledgeRecords,
  publicKnowledgeCorpus
} = require(path.join(outputDirectory, "public-records.js"));

const {
  retrievePublicKnowledge,
  getRetrievedSourceIds,
  validateCitationIds
} = require(path.join(outputDirectory, "knowledge.js"));

fs.rmSync(outputDirectory, { recursive: true, force: true });

test("compiles the curated public corpus with unique record and source IDs", () => {
  assert.equal(publicKnowledgeRecords.length, 28);
  assert.equal(publicKnowledgeCorpus.length, 28);
  assert.equal(new Set(publicKnowledgeRecords.map((record) => record.recordId)).size, 28);

  const sourceIds = publicKnowledgeRecords.flatMap((record) =>
    record.sources.map((source) => source.sourceId)
  );
  assert.equal(new Set(sourceIds).size, sourceIds.length);
});

test("exports only public or limited allowlisted facts with public provenance", () => {
  for (const record of publicKnowledgeCorpus) {
    assert.ok(["public", "limited"].includes(record.disclosure.level));
    assert.deepEqual(
      Object.keys(record.facts).sort(),
      [...record.disclosure.allowedFields].sort()
    );
    assert.ok(record.sources.length > 0);
    assert.ok(record.sources.every((source) =>
      source.kind !== "owner-confirmation" &&
      typeof source.uri === "string" &&
      source.uri.startsWith("https://")
    ));
    for (const fact of Object.values(record.facts)) {
      assert.ok(fact.sourceIds.length > 0);
      assert.ok(fact.sourceIds.every((sourceId) =>
        record.sources.some((source) => source.sourceId === sourceId)
      ));
    }
  }
});

test("does not include excluded collaboration or private project records", () => {
  const ids = publicKnowledgeCorpus.map((record) => record.recordId);
  assert.ok(!ids.includes("collaboration:beyond-the-page"));
  assert.ok(!ids.includes("project:testing-ground"));
  assert.ok(!ids.some((id) => id.includes("private")));
});

test("includes a Contact page route without exposing direct contact details", () => {
  const contact = publicKnowledgeCorpus.find((record) => record.recordId === "capability:contact-page");
  assert.ok(contact);
  assert.equal(contact.facts.url.value, "https://jayjaytgg.vercel.app/contact");
  const serialized = JSON.stringify(publicKnowledgeCorpus);
  assert.doesNotMatch(serialized, /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  assert.doesNotMatch(serialized, /(?:^|[^\d])(?:\+?\d[\s().-]*){9,15}\d?(?:$|[^\d])/);
});

test("keeps sensitive or unresolved project claims out of public facts", () => {
  const byId = Object.fromEntries(publicKnowledgeCorpus.map((record) => [record.recordId, record]));

  assert.equal(byId["project:testing-ground"], undefined);
  assert.match(byId["project:craftmish"].facts.purpose.value, /learning and knowledge platform/i);
  assert.equal(byId["project:craftmish"].facts.verifiedCapabilities.value.length, 3);
  assert.equal(byId["project:alvora"].facts.purpose, undefined);
  assert.equal(byId["project:clutchtopup"], undefined);
  assert.equal(byId["project:trading-signal-dropper"].facts.purpose, undefined);
  assert.match(byId["project:buildtrace"].facts.lifecycle.value, /Pre-implementation/);
  assert.match(byId["project:auren"].facts.classification.value, /Fictional/);
});

test("preserves explicit limitations for fictional and local-first demonstrations", () => {
  const byId = Object.fromEntries(publicKnowledgeCorpus.map((record) => [record.recordId, record]));

  assert.ok(byId["project:alder-grove-schools"].limitations.some((value) => /fictional/i.test(value)));
  assert.ok(byId["project:havenwell-pharmacy-demo"].limitations.some((value) => /not a live pharmacy/i.test(value)));
  assert.equal(byId["project:cv-studio"], undefined);
  assert.doesNotMatch(JSON.stringify(publicKnowledgeCorpus), /clutchtopup|cv-generator|cv-studio/i);
  assert.ok(byId["project:hello-world"].limitations.some((value) => /localStorage/i.test(value)));
});

test("supports broad portfolio questions without exposing non-public records", () => {
  const retrieved = retrievePublicKnowledge(publicKnowledgeCorpus, "What projects have you built?", {
    maxRecords: 6
  });

  assert.equal(retrieved.length, 6);
  assert.ok(retrieved.some((record) => record.recordId === "profile:jayjaytgg"));
  assert.ok(retrieved.some((record) => record.recordId === "project:agore"));
  assert.ok(retrieved.every((record) => ["public", "limited"].includes(record.disclosure.level)));
});

test("keeps citations restricted to sources retrieved for the current answer", () => {
  const retrieved = retrievePublicKnowledge(publicKnowledgeCorpus, "Tell me about Agoré");
  const allowed = getRetrievedSourceIds(retrieved);

  assert.ok(allowed.length > 0);
  assert.equal(validateCitationIds(allowed, allowed), true);
  assert.equal(validateCitationIds(["src:private:notes"], allowed), false);
});
