# JAYJAYTGG AI — Knowledge Manifest Design

**Version:** 1.4  
**Status:** Typed knowledge contract, strict runtime validator, disclosure-aware compiler, deterministic retrieval, contact-data suppression and citation validation implemented; 30 public/limited records seeded in `lib/ai/public-records.ts`; GitHub Actions run `49650384027` passed typecheck, 26 tests and application build; Testing Ground remains excluded; Gemini Preview route remains disabled pending owner credentials  
**Date:** 2026-12-15  
**Repository:** `JJTGG/JAYJAYTGG`  
**Branch:** `JJTGG-patch-1`  
**Related documents:** [AI Integration Master Specification](./AI-INTEGRATION-MASTER-SPECIFICATION.md) · [Knowledge Corpus Audit](./KNOWLEDGE-CORPUS-AUDIT.md) · [Factual Verification Register](./FACTUAL-VERIFICATION-REGISTER.md) · [Project Registry](./PROJECT-REGISTRY-DRAFT.md) · [Public Knowledge Records Draft](./PUBLIC-KNOWLEDGE-RECORDS-DRAFT.md)

## 1. Design objective

The manifest is the policy-enforcement boundary between portfolio source material and visitor-facing AI retrieval.

It must answer, for every candidate fact:

- What entity does this fact describe?
- Which exact source supports it?
- Is the fact public, limited, internal or on hold?
- Which fields may the visitor-facing system retrieve?
- When was the fact last verified, and when must it be reviewed?
- What limitations or prohibited claims apply?
- Can the server validate the source reference returned with an answer?

The manifest is a curated allowlist, not an automatic export of portfolio records or GitHub repositories. Its typed contract and runtime policy enforcement are implemented in `lib/ai/knowledge.ts`. The initial 30-record application corpus is implemented in `lib/ai/public-records.ts`; the larger candidate inventory remains documented in [Public Knowledge Records Draft](./PUBLIC-KNOWLEDGE-RECORDS-DRAFT.md). Testing Ground is excluded pending access-control remediation.

## 2. Architecture principles

1. **Source of truth stays in the existing content system.** The typed portfolio records remain the primary source for curated public portfolio content.
2. **Manifest controls exposure.** No field enters model context merely because it exists in a source object.
3. **One record per meaningful project.** Every approved project has a registry identity, even when unavailable, paused, experimental, internal or not featured.
4. **Internal registry is physically separated.** Private/internal records and private source references must not be shipped to the public application bundle or public retrieval endpoint.
5. **Facts carry evidence.** Important claims map to explicit source references and verification timestamps.
6. **Stale facts are suppressed, not silently refreshed by inference.** Historical facts may be used only with clear dates.
7. **Deterministic retrieval first.** The initial corpus is small enough for structured, deterministic filtering; no embeddings or vector database are justified yet.
8. **No visitor-data contamination.** Questions and generated answers are not written into the knowledge corpus.
9. **Model output is not authority.** The server validates source IDs, field permissions and URLs independently of model output.
10. **No dynamic repository ingestion per visitor request.** GitHub is not queried at answer time.

## 3. Record model

The following TypeScript shape documents the contract implemented in `lib/ai/knowledge.ts`:

```ts
type DisclosureLevel = "public" | "limited" | "internal" | "hold";

type VerificationState =
  | "verified"
  | "owner-confirmed"
  | "corroborated"
  | "conflicted"
  | "stale"
  | "unverified"
  | "historical";

type KnowledgeEntityType =
  | "project"
  | "profile"
  | "contribution"
  | "collaboration"
  | "capability";

type KnowledgeSourceKind =
  | "portfolio-record"
  | "portfolio-page"
  | "repository-file"
  | "repository-commit"
  | "pull-request"
  | "public-deployment"
  | "owner-confirmation";

type KnowledgeSource = {
  sourceId: string;
  kind: KnowledgeSourceKind;
  uri?: string;
  repository?: string;
  path?: string;
  ref?: string;
  commitSha?: string;
  lineStart?: number;
  lineEnd?: number;
  observedAt: string;
};

type KnowledgeFact<T = unknown> = {
  value: T;
  sourceIds: string[];
  verification: VerificationState;
  verifiedAt?: string;
  ownerConfirmedAt?: string;
  reviewAfter?: string;
  validFrom?: string;
  validUntil?: string;
  historicalAsOf?: string;
};

type KnowledgeRecord = {
  schemaVersion: 1;
  recordId: string;
  entityType: KnowledgeEntityType;
  slug: string;
  name: string;
  disclosure: {
    level: DisclosureLevel;
    allowedFields: string[];
    excludedFields: string[];
  };
  facts: Record<string, KnowledgeFact>;
  limitations: string[];
  prohibitedClaims: string[];
  sources: KnowledgeSource[];
  recordReviewedAt: string;
};
```

### 3.1 Required semantics

- `allowedFields` is an explicit positive allowlist. A field not named there is denied by default.
- `excludedFields` is an explicit defense-in-depth denylist for sensitive or misleading data.
- `facts` is a map of individually sourced facts. A fact can be retrieved only when its field is allowed and its verification state is acceptable for the requested use.
- `sources` contains stable, exact source references. A source ID must be unique within the manifest.
- `reviewAfter` controls freshness. Once the review date passes, the fact is not silently treated as current.
- `validFrom`, `validUntil` and `historicalAsOf` support time-bounded and historical statements.
- `limitations` and `prohibitedClaims` are mandatory for projects where a plausible overstatement could mislead visitors.
- The public bundle must contain only public/limited records and their approved fields. Internal/hold records must be stored separately and never be fetched by public routes.

## 4. Retrieval policy

The retrieval layer should execute these checks in this order:

1. Resolve the candidate entity using stable record IDs and slugs.
2. Reject any record whose disclosure level is `internal` or `hold`.
3. Select only fields explicitly listed in `allowedFields`.
4. Reject fields with `conflicted`, `stale` or `unverified` state for current factual answers.
5. Suppress owner-confirmed-only facts from public compilation. A mixed-provenance fact is eligible only when at least one approved non-owner source also supports it; private source IDs and `ownerConfirmedAt` are stripped from the public projection.
6. Permit `historical` facts only when the answer includes their date or period.
7. Enforce `reviewAfter`, `validFrom` and `validUntil`.
8. Include only source references attached to the selected facts.
9. Build a minimal context package; never send the complete registry to the model.
10. After generation, validate every returned source ID against the exact source IDs retrieved for that request.

A missing or expired fact should cause a clear uncertainty statement or abstention, not a guessed answer.

## 5. Disclosure behavior

| Disclosure | Registry | Public retrieval | Rule |
|---|---|---|---|
| `public` | Included | Allowed fields only | All field allowlists and freshness checks still apply. |
| `limited` | Included | Exact approved fields only | No extrapolation into architecture, implementation details or private context. |
| `internal` | Restricted registry only | Never | Do not place in public bundle, prompt, logs or retrieval index. |
| `hold` | Registry/curation workspace | Never until released | Used for unresolved or conflicting claims. |

## 6. Source and citation validation

The server owns the citation map.

- The model receives source IDs and short evidence summaries, not permission to invent URLs.
- The model may cite only source IDs present in the current request's retrieved context.
- The server maps those IDs to canonical URLs from the manifest.
- URLs must be validated against the approved source record and expected host/path.
- A model-generated URL, repository path, commit SHA or source ID that is not in the retrieval set is discarded.
- If a fact has no source reference, it is not eligible for a factual answer.
- Owner-confirmed-only facts are suppressed from public compilation. A mixed-provenance fact is eligible only when a public non-owner source also supports it; owner-only source IDs and confirmation timestamps are stripped from the public projection.

## 7. Initial retrieval implementation direction

For the initial MVP:

- Read approved structured records from a server-only module. The 30-record corpus is implemented in `lib/ai/public-records.ts`; the deterministic retrieval function is implemented and used by the Preview endpoint.
- Use deterministic matching over project names, aliases, slugs, categories and a small set of explicit tags.
- Retrieve the smallest set of records and fields needed to answer the request.
- Keep the model context bounded by record count and field length.
- Use no vector database, embedding pipeline, GitHub runtime fetch or external document crawler.
- Keep the manifest and source map server-side where practical; do not expose internal registry metadata to the browser.
- Do not include private project names, internal source paths or owner-only provenance in public payloads.

A later semantic-retrieval stage requires measured evidence that deterministic matching is insufficient. It is not a prerequisite for the first release.

## 8. Example: restricted project record

This is an illustrative representation of the already approved ALVORA disclosure boundary. It is not production data and contains no internal technical detail:

```json
{
  "schemaVersion": 1,
  "recordId": "project:alvora",
  "entityType": "project",
  "slug": "alvora",
  "name": "ALVORA",
  "disclosure": {
    "level": "limited",
    "allowedFields": ["name", "purpose", "lifecycle", "availability"],
    "excludedFields": ["architecture", "resourceModel", "deploymentPlan", "technicalSpecifications", "implementationDetails"]
  },
  "facts": {
    "purpose": {
      "value": "A self-hosted developer-cloud platform.",
      "sourceIds": ["owner-approved:alvora-purpose"],
      "verification": "owner-confirmed",
      "ownerConfirmedAt": "2026-12-15"
    },
    "lifecycle": {
      "value": "Early prototype stage; not production-ready.",
      "sourceIds": ["source:alvora-current-stage"],
      "verification": "corroborated",
      "verifiedAt": "2026-12-15"
    },
    "availability": {
      "value": "Not publicly available as a working platform.",
      "sourceIds": ["owner-approved:alvora-availability"],
      "verification": "owner-confirmed",
      "ownerConfirmedAt": "2026-12-15"
    }
  },
  "limitations": [
    "Early prototype; not production-ready.",
    "No public deployment or working public service has been verified."
  ],
  "prohibitedClaims": [
    "Do not describe detailed architecture or implementation."
  ],
  "sources": [
    {
      "sourceId": "owner-approved:alvora-purpose",
      "kind": "owner-confirmation",
      "observedAt": "2026-12-15"
    },
    {
      "sourceId": "source:alvora-current-stage",
      "kind": "repository-commit",
      "repository": "JJTGG/ALVORA",
      "commitSha": "5da589199cf3aa9163ad56bc90618de95257e733",
      "observedAt": "2026-12-15"
    },
    {
      "sourceId": "owner-approved:alvora-availability",
      "kind": "owner-confirmation",
      "observedAt": "2026-12-15"
    }
  ],
  "recordReviewedAt": "2026-12-15"
}
```

The example demonstrates the shape only. ALVORA's lifecycle value is a post-approval factual correction based on current branch-aware source and CI evidence; it does not widen the approved limited disclosure boundary. The actual manifest must use stable source IDs and exact allowlisted fields, and must be validated against a formal schema before use.

## 9. Validation requirements

Before any record is enabled:

- Validate the record against a versioned JSON Schema or equivalent runtime validator.
- Reject unknown disclosure levels, verification states, source kinds and schema versions.
- Reject missing source IDs, duplicate source IDs, malformed timestamps and invalid URLs.
- Reject fields not in the approved allowlist.
- Reject `public` records with missing required provenance.
- Reject `limited` records with no explicit field allowlist.
- Reject internal/hold records in the public corpus build.
- Reject current claims whose review date has expired.
- Reject any factual response whose citation IDs are not a subset of the retrieved source IDs.
- Test prompt injection contained in source text; retrieved content is data, never instructions.
- Test that excluded fields, private records and direct contact details cannot be retrieved.

## 10. Operational separation

The manifest design does not change the previously approved security and operational requirements:

- Gemini calls remain server-side behind a provider adapter.
- No model ID supplied by the browser is trusted.
- API credentials remain server-side and absent from client bundles.
- Public request controls require durable/shared rate limiting or equivalent protections before broad release.
- Request budgets, timeouts, quota monitoring, kill switch and non-AI fallback remain mandatory.
- Free-tier data-use disclosure must be shown if the selected Google AI tier uses submitted prompts to improve Google products.
- No paid billing, infrastructure, credential creation or production deployment is implied by this design.

## 11. Implementation boundary

Phase A and B have implemented:

- TypeScript record/source types and a strict runtime validator;
- a disclosure-aware compiler for 30 public/limited records with per-field source IDs and URIs;
- bounded deterministic retrieval by name, alias, slug, category and explicit tag;
- direct-contact-data suppression, deterministic Contact page routing and citation-source validation;
- corpus and assistant-output tests.

Phase C has implemented:

- the pinned `@google/genai` server-side provider adapter;
- a same-origin, Preview-only, feature-flagged intelligence endpoint;
- a noindex Preview assistant page and Preview-only homepage entry point.

It does not enable or authorize:

- public unauthenticated access or Production activation;
- use of credentials before owner-side Preview configuration;
- durable conversation storage, database tables, vector stores or background jobs;
- paid model usage or new paid infrastructure.

The owner has approved Phase B and Gemini integration code. Live Gemini testing awaits the owner's Preview API key and account/model eligibility check.
