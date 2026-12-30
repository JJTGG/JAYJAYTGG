const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const sourcePath = path.resolve(__dirname, "../../lib/ai/knowledge.ts");
const compilerPath = path.resolve(__dirname, "../../node_modules/typescript/bin/tsc");
const outputDirectory = fs.mkdtempSync(path.join(os.tmpdir(), "ai-knowledge-"));
const compilerConfigPath = path.join(outputDirectory, "tsconfig.json");
fs.writeFileSync(compilerConfigPath, JSON.stringify({
  compilerOptions: {
    module: "commonjs",
    target: "es2022",
    skipLibCheck: true,
    strict: true,
    rootDir: path.dirname(sourcePath),
    outDir: outputDirectory
  },
  files: [sourcePath]
}));
execFileSync(process.execPath, [
  compilerPath,
  "--project",
  compilerConfigPath
], { stdio: "pipe" });

const {
  validateKnowledgeRecord,
  compilePublicCorpus,
  retrievePublicKnowledge,
  getRetrievedSourceIds,
  validateCitationIds
} = require(path.join(outputDirectory, "knowledge.js"));
fs.rmSync(outputDirectory, { recursive: true, force: true });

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

test("rejects non-ISO date strings", () => {
  const invalid = record({ recordReviewedAt: "15-12-2026" });
  assert.ok(validateKnowledgeRecord(invalid).some((error) => error.includes("recordReviewedAt")));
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
    recordId: "project:internal",
    disclosure: { level: "internal", allowedFields: ["purpose"], excludedFields: [] }
  });
  const ownerOnly = record({
    recordId: "project:owner-only",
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

  const mixedProvenance = record({
    recordId: "project:mixed",
    facts: {
      purpose: {
        value: "A public project purpose.",
        sourceIds: ["src:readme", "src:owner"],
        verification: "owner-confirmed",
        ownerConfirmedAt: "2026-12-15"
      }
    },
    sources: [
      {
        sourceId: "src:readme",
        kind: "repository-file",
        uri: "https://github.com/JJTGG/sample/blob/main/README.md",
        observedAt: "2026-12-15"
      },
      {
        sourceId: "src:owner",
        kind: "owner-confirmation",
        observedAt: "2026-12-15"
      }
    ]
  });
  const [publicMixed] = compilePublicCorpus([mixedProvenance], { asOf: "2026-12-15" });
  assert.deepEqual(publicMixed.facts.purpose.sourceIds, ["src:readme"]);
  assert.equal("ownerConfirmedAt" in publicMixed.facts.purpose, false);
  assert.deepEqual(publicMixed.sources.map((source) => source.sourceId), ["src:readme"]);
});


test("rejects direct contact fields and embedded contact details", () => {
  const emailField = record({
    disclosure: {
      level: "public",
      allowedFields: ["purpose", "email"],
      excludedFields: []
    },
    facts: {
      purpose: {
        value: "A public project.",
        sourceIds: ["src:readme"],
        verification: "verified",
        verifiedAt: "2026-12-15"
      },
      email: {
        value: "person@example.com",
        sourceIds: ["src:readme"],
        verification: "verified",
        verifiedAt: "2026-12-15"
      }
    }
  });
  assert.ok(validateKnowledgeRecord(emailField).some((error) => error.includes("direct-contact")));

  const embeddedEmail = record({
    facts: {
      purpose: {
        value: "Contact the owner at person@example.com.",
        sourceIds: ["src:readme"],
        verification: "verified",
        verifiedAt: "2026-12-15"
      }
    }
  });
  assert.ok(validateKnowledgeRecord(embeddedEmail).some((error) => error.includes("direct-contact data")));

  const embeddedPhone = record({
    facts: {
      purpose: {
        value: "Call me at 08012345678.",
        sourceIds: ["src:readme"],
        verification: "verified",
        verifiedAt: "2026-12-15"
      }
    }
  });
  assert.ok(validateKnowledgeRecord(embeddedPhone).some((error) => error.includes("direct-contact data")));

  const contactMetadata = record({ tags: ["owner@example.com"] });
  assert.ok(validateKnowledgeRecord(contactMetadata).some((error) => error.includes("tags contains direct-contact data")));
});

test("retrieves public records deterministically by alias, category and tag", () => {
  const input = record({
    aliases: ["Agoré"],
    categories: ["social platform"],
    tags: ["community"],
    facts: {
      purpose: {
        value: "A social platform for community interaction.",
        sourceIds: ["src:readme"],
        verification: "verified",
        verifiedAt: "2026-12-15"
      },
      lifecycle: {
        value: "Beta stage.",
        sourceIds: ["src:readme"],
        verification: "verified",
        verifiedAt: "2026-12-15"
      }
    },
    disclosure: {
      level: "public",
      allowedFields: ["purpose", "lifecycle"],
      excludedFields: []
    }
  });
  const [compiled] = compilePublicCorpus([input], { asOf: "2026-12-15" });

  const byAlias = retrievePublicKnowledge([compiled], "Agore");
  assert.equal(byAlias.length, 1);
  assert.deepEqual(Object.keys(byAlias[0].facts), ["purpose", "lifecycle"]);

  const byCategory = retrievePublicKnowledge([compiled], "social platform");
  assert.deepEqual(Object.keys(byCategory[0].facts), ["purpose"]);

  const byTag = retrievePublicKnowledge([compiled], "community");
  assert.equal(byTag.length, 1);
  assert.deepEqual(getRetrievedSourceIds(byTag), ["src:readme"]);
  assert.equal(validateCitationIds(["src:readme"], getRetrievedSourceIds(byTag)), true);
  assert.deepEqual(retrievePublicKnowledge([compiled], "unrelated topic"), []);
});

test("rejects citations not present in the retrieved source set", () => {
  assert.equal(validateCitationIds(["src:readme"], ["src:readme"]), true);
  assert.equal(validateCitationIds(["src:private"], ["src:readme"]), false);
});
