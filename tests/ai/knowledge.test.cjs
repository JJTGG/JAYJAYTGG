const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const ts = require("typescript");

const sourcePath = path.resolve(__dirname, "../../lib/ai/knowledge.ts");
const source = fs.readFileSync(sourcePath, "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 }
}).outputText;
const loaded = new Module(sourcePath, module);
loaded.filename = sourcePath;
loaded.paths = Module._nodeModulePaths(path.dirname(sourcePath));
loaded._compile(compiled, sourcePath);

const { validateKnowledgeRecord, compilePublicCorpus, validateCitationIds } = loaded.exports;

function record(overrides = {}) {
  return {
    schemaVersion: 1,
    recordId: "project:sample",
    entityType: "project",
    slug: "sample",
    name: "Sample",
    disclosure: { level: "public", allowedFields: ["purpose"], excludedFields: ["architecture"] },
    facts: {
      purpose: {
        value: "A bounded public description.",
        sourceIds: ["src:readme"],
        verification: "verified",
        verifiedAt: "2026-12-15"
      }
    },
    limitations: ["Prototype only."],
    prohibitedClaims: ["Do not claim production readiness."],
    sources: [
      {
        sourceId: "src:readme",
        kind: "repository-file",
        uri: "https://github.com/JJTGG/sample/blob/main/README.md",
        repository: "JJTGG/sample",
        path: "README.md",
        ref: "main",
        observedAt: "2026-12-15"
      }
    ],
    recordReviewedAt: "2026-12-15",
    ...overrides
  };
}

test("accepts a valid allowlisted record", () => {
  assert.deepEqual(validateKnowledgeRecord(record()), []);
});

test("rejects facts outside the explicit allowlist", () => {
  const invalid = record({
    facts: {
      purpose: {
        value: "Public.",
        sourceIds: ["src:readme"],
        verification: "verified",
        verifiedAt: "2026-12-15"
      },
      architecture: {
        value: "Private detail.",
        sourceIds: ["src:readme"],
        verification: "verified",
        verifiedAt: "2026-12-15"
      }
    }
  });
  assert.ok(validateKnowledgeRecord(invalid).some((error) => error.includes("not allowlisted")));
});

test("rejects malformed dates and unknown source references", () => {
  const invalid = record({
    recordReviewedAt: "2026-02-31",
    facts: {
      purpose: {
        value: "Public.",
        sourceIds: ["src:missing"],
        verification: "verified",
        verifiedAt: "2026-12-15"
      }
    }
  });
  const errors = validateKnowledgeRecord(invalid);
  assert.ok(errors.some((error) => error.includes("recordReviewedAt")));
  assert.ok(errors.some((error) => error.includes("unknown sourceId")));
});

test("suppresses stale, conflicted and unverified facts", () => {
  const input = record({
    facts: {
      purpose: {
        value: "Current purpose.",
        sourceIds: ["src:readme"],
        verification: "verified",
        verifiedAt: "2026-12-15"
      },
      oldStatus: {
        value: "Old status.",
        sourceIds: ["src:readme"],
        verification: "stale"
      }
    },
    disclosure: {
      level: "public",
      allowedFields: ["purpose", "oldStatus"],
      excludedFields: []
    }
  });
  const [compiledRecord] = compilePublicCorpus([input], { asOf: "2026-12-15" });
  assert.deepEqual(Object.keys(compiledRecord.facts), ["purpose"]);
});

test("never exports internal records or owner-confirmation provenance", () => {
  const internal = record({
    disclosure: { level: "internal", allowedFields: ["purpose"], excludedFields: [] }
  });
  const ownerOnly = record({
    facts: {
      purpose: {
        value: "Owner-confirmed statement.",
        sourceIds: ["src:owner"],
        verification: "owner-confirmed",
        ownerConfirmedAt: "2026-12-15"
      }
    },
    sources: [
      {
        sourceId: "src:owner",
        kind: "owner-confirmation",
        observedAt: "2026-12-15"
      }
    ]
  });
  assert.deepEqual(compilePublicCorpus([internal, ownerOnly], { asOf: "2026-12-15" }), []);
});

test("rejects citations not present in the retrieved source set", () => {
  assert.equal(validateCitationIds(["src:readme"], ["src:readme"]), true);
  assert.equal(validateCitationIds(["src:private"], ["src:readme"]), false);
});
