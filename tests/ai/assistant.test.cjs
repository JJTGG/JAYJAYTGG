const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const aiDirectory = path.resolve(__dirname, "../../lib/ai");
const compilerPath = path.resolve(__dirname, "../../node_modules/typescript/bin/tsc");
const outputDirectory = fs.mkdtempSync(path.join(os.tmpdir(), "ai-assistant-policy-"));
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
    path.join(aiDirectory, "public-records.ts"),
    path.join(aiDirectory, "assistant.ts"),
    path.join(aiDirectory, "contact-intent.ts")
  ]
}));

execFileSync(process.execPath, [compilerPath, "--project", compilerConfigPath], {
  stdio: "pipe"
});

const {
  buildGroundedInput,
  containsSensitiveContactData,
  isContactRequest,
  parseGroundedAnswer
} = require(path.join(outputDirectory, "assistant.js"));

const {
  retrievePublicKnowledge
} = require(path.join(outputDirectory, "knowledge.js"));

const {
  publicKnowledgeCorpus
} = require(path.join(outputDirectory, "public-records.js"));

fs.rmSync(outputDirectory, { recursive: true, force: true });

test("builds model input from retrieved public facts only", () => {
  const retrieved = retrievePublicKnowledge(publicKnowledgeCorpus, "Meayu");
  const prompt = buildGroundedInput("What is Meayu?", retrieved);

  assert.match(prompt, /Meayu/);
  assert.match(prompt, /src:project:meayu:readme/);
  assert.doesNotMatch(prompt, /owner-confirmation/);
  assert.doesNotMatch(prompt, /beyond-the-page/i);
});

test("accepts a grounded answer with citations from the retrieved set", () => {
  const retrieved = retrievePublicKnowledge(publicKnowledgeCorpus, "Meayu");
  const answer = parseGroundedAnswer(JSON.stringify({
    answer: "Meayu is a platform direction for creating tailored digital experiences.",
    status: "answered",
    citations: ["src:project:meayu:readme"]
  }), retrieved);

  assert.equal(answer.status, "answered");
  assert.equal(answer.sources.length, 1);
  assert.equal(answer.sources[0].title, "Meayu");
  assert.match(answer.sources[0].uri, /^https:\/\/github\.com\//);
});

test("rejects citations outside the current retrieval set", () => {
  const retrieved = retrievePublicKnowledge(publicKnowledgeCorpus, "Meayu");

  assert.throws(() => parseGroundedAnswer(JSON.stringify({
    answer: "An unsupported claim.",
    status: "answered",
    citations: ["src:private:internal"]
  }), retrieved), /outside the retrieved evidence set/);
});

test("rejects factual answers without citations", () => {
  const retrieved = retrievePublicKnowledge(publicKnowledgeCorpus, "Meayu");

  assert.throws(() => parseGroundedAnswer(JSON.stringify({
    answer: "Meayu does many things.",
    status: "answered",
    citations: []
  }), retrieved), /require at least one retrieved source/);
});

test("accepts a clear abstention without unrelated citations", () => {
  const retrieved = retrievePublicKnowledge(publicKnowledgeCorpus, "Meayu");
  const answer = parseGroundedAnswer(JSON.stringify({
    answer: "I do not have enough verified information to answer that.",
    status: "unsupported",
    citations: []
  }), retrieved);

  assert.equal(answer.status, "unsupported");
  assert.deepEqual(answer.sources, []);
});

test("rejects raw links, HTML and direct contact data in model output", () => {
  const retrieved = retrievePublicKnowledge(publicKnowledgeCorpus, "Meayu");
  const unsafeAnswers = [
    "Visit https://example.com for more.",
    "Email owner@example.com for details.",
    "Call +234 801 234 5678.",
    "<script>alert(1)</script>"
  ];

  for (const answer of unsafeAnswers) {
    assert.throws(() => parseGroundedAnswer(JSON.stringify({
      answer,
      status: "answered",
      citations: ["src:project:meayu:readme"]
    }), retrieved));
  }
});

test("routes contact requests to the public Contact page without Gemini", () => {
  assert.equal(isContactRequest("How can I contact JAYJAYTGG?"), true);
  assert.equal(isContactRequest("What email should I use?"), true);
  assert.equal(isContactRequest("What is the phone number?"), true);
  assert.equal(isContactRequest("What is Meayu?"), false);
});

test("detects contact details before sending visitor input to Gemini", () => {
  assert.equal(containsSensitiveContactData("Please email me at visitor@example.com"), true);
  assert.equal(containsSensitiveContactData("Call +234 801 234 5678"), true);
  assert.equal(containsSensitiveContactData("What is the purpose of Meayu?"), false);
});

test("rejects malformed and oversized model response objects", () => {
  const retrieved = retrievePublicKnowledge(publicKnowledgeCorpus, "Meayu");

  assert.throws(() => parseGroundedAnswer("not json", retrieved), /valid JSON/);
  assert.throws(() => parseGroundedAnswer(JSON.stringify({
    answer: "A".repeat(2300),
    status: "answered",
    citations: ["src:project:meayu:readme"]
  }), retrieved), /exceeds the response limit/);
  assert.throws(() => parseGroundedAnswer(JSON.stringify({
    answer: "An answer.",
    status: "answered",
    citations: ["src:project:meayu:readme"],
    extra: "not allowed"
  }), retrieved), /unexpected fields/);
});
