# JAYJAYTGG AI — Consolidated Implementation Plan

**Version:** 1.2  
**Status:** Phase A, Phase B and Gemini integration code are implemented on `JJTGG-patch-1`; live provider verification is pending owner-side credentials and account eligibility  
**Date:** 2026-12-15  
**Repository:** `JJTGG/JAYJAYTGG`  
**Target branch:** `JJTGG-patch-1`  
**Companion documents:** [Master Specification](./AI-INTEGRATION-MASTER-SPECIFICATION.md) · [Knowledge Manifest Design](./KNOWLEDGE-MANIFEST-DESIGN.md) · [Public Knowledge Records](./PUBLIC-KNOWLEDGE-RECORDS-DRAFT.md) · [Factual Verification Register](./FACTUAL-VERIFICATION-REGISTER.md) · [Project Registry](./PROJECT-REGISTRY-DRAFT.md) · [Knowledge Corpus Audit](./KNOWLEDGE-CORPUS-AUDIT.md) · [Protected Preview Setup](./PREVIEW-SETUP.md)

## 1. Decision and scope

The documentation and curation phase is closed. Phase A's typed knowledge contract and policy enforcement, Phase B's curated public corpus, and Phase C's Gemini provider adapter, protected Preview endpoint and assistant page are implemented on `JJTGG-patch-1`. The remaining work is owner-side Preview credential setup, live Gemini verification and Phase D evaluation.

The owner has explicitly approved Phase B corpus population and Gemini integration. This approval covers branch-scoped application code, tests and documentation. It does not authorize paid usage, Production activation, public unauthenticated access, new infrastructure or deployment changes. The owner will retrieve and configure the Preview API key directly in Vercel; the key must not be shared in chat or committed.

**Target outcome:** a visitor-facing, read-only portfolio assistant that answers bounded questions about the public portfolio using approved, source-linked knowledge and a server-side Google Gemini integration.

## 2. Fixed constraints

- Work only on `JJTGG-patch-1`; do not modify `main`.
- Keep `/character` excluded and `/world` separate.
- Do not use private repositories, private documentation, prior conversations or personal memories as visitor-facing sources.
- Do not place contact details, affiliate/referral URLs, internal architecture or owner-only provenance in model context.
- Every retrieved field must have an explicit disclosure allowlist and source provenance.
- Treat model output as untrusted. Validate citations and links server-side.
- Keep Gemini credentials server-side. Never accept a model ID, arbitrary URL or privileged action from the browser.
- Begin in protected Vercel Preview only. No public unauthenticated endpoint until durable/shared abuse controls, request budgets, quota monitoring and a kill switch are implemented and tested.
- No paid Gemini tier, paid model, paid grounding, database, vector service, hosting upgrade, subscription or other cost-bearing dependency without a separate estimate and explicit approval.
- No production deployment or public feature activation without separate authorization.

## 3. Implementation sequence

### Phase A — Manifest and policy enforcement

1. Implement the typed record/source contract and equivalent strict runtime validator from [Knowledge Manifest Design](./KNOWLEDGE-MANIFEST-DESIGN.md). **Complete.**
2. Reject unknown fields, invalid disclosure/verification values, duplicate IDs, malformed dates, missing provenance, invalid source ranges and unsupported schema versions. **Complete.**
3. Build a public-corpus compiler that accepts only `public` and `limited` records and only their explicitly allowed fields, suppressing stale/conflicted/unverified facts and private owner-only provenance. **Complete.**
4. Keep internal/hold records and owner-only source metadata outside the public bundle and endpoint. **Complete.**
5. Add bounded deterministic retrieval by project name, aliases, slug, category and explicit tags. Do not add embeddings or a vector database. **Complete.**
6. Validate every citation against the source IDs retrieved for the current request. **Complete.**

**Exit gate:** passed on `JJTGG-patch-1` in GitHub Actions run `49645420136`: TypeScript typecheck, all 9 knowledge-policy tests and full application build. Coverage includes allowlist enforcement, internal/hold exclusion, freshness suppression, direct-contact data rejection, private provenance stripping, deterministic retrieval and citation-source validation.

### Phase B — Minimal verified corpus

1. Start with a deliberately small set of records and fields whose exact source references are available.
2. Preserve limitations and prohibited claims alongside the facts they constrain.
3. Do not wait for every project to become retrievable. Registry completeness and visitor-corpus readiness are separate.
4. Exclude Testing Ground from the visitor corpus until restricted-preview enforcement is remediated and both unauthenticated and authorized access are tested.
5. For Trading Tools, include only name and high-level purpose. Do not retrieve market data or freshness claims.
6. Suppress uncertain availability/capability fields for Agoré, Fake OS, Meayu and LUDIVON until their individual evidence gates pass.
7. Keep historical or owner-confirmed facts explicitly labelled and dated where appropriate.

**Exit gate:** implemented and validated in GitHub Actions run `49650384027`: 30 records compile with unique IDs and public provenance; 26 policy, corpus and assistant-output tests pass. Testing Ground remains excluded. Every included fact has a source ID, source URI, observation date and acceptable verification state.

### Phase C — Gemini provider and protected Preview endpoint

1. Add the official `@google/genai` SDK (pinned to `3.9.0`) behind `lib/ai/providers/google-gemini.ts`.
2. Keep the model ID configurable through the server-only `GEMINI_MODEL` environment variable; the initial candidate is `gemini-3.8-flash`, subject to account/project eligibility.
3. Confirm Free-tier access and quotas in the owner's Google AI Studio project before making a live request. Do not silently fall back to paid usage.
4. Keep `GEMINI_API_KEY` server-side and scoped to Preview. The integration code is ready; no key has been provided to the repository or configured in Vercel.
5. Add request validation, input-size limits, timeouts, bounded output, error handling and safe fallback.
6. Do not store full visitor prompts/responses by default.
7. Show just-in-time disclosure that requests are processed by Google Gemini and accurately describe the selected tier's data-use terms. Do not invite secrets or sensitive personal data.
8. The endpoint is code-restricted to Vercel Preview and local development. The Vercel project has Preview Deployment Protection enabled for non-custom-domain deployment URLs. A process-local limit of 6 requests per 10 minutes is defense-in-depth for protected Preview only, not a public release control.

**Exit gate:** code-level checks pass in run `49650384027` (typecheck, 26 tests and build). Live Gemini, credential isolation, quota/error behavior and actual Preview access tests remain pending the owner's Preview environment setup.

### Phase D — Evaluation and visitor experience (not yet authorized)

A Preview-only page and homepage entry point exist as a protected test surface. Broader visitor-experience work remains separate.

1. Create and run a fixed evaluation set covering project discovery, status, limitations, comparisons, unknown questions, prompt injection and disclosure-boundary probes.
2. Score factual correctness, citation validity, abstention, privacy-boundary compliance, latency and failure handling.
3. Require the assistant to abstain when evidence is missing, stale or conflicting.
4. Integrate the assistant into the portfolio only after preview evaluation and accessibility/mobile review.
5. Preserve a usable non-AI navigation path and an obvious way to end/reset the interaction.

**Exit gate:** agreed evaluation thresholds pass, privacy and abuse tests pass, fallback works, and the owner approves the preview experience.

## 4. Evidence items that do not block the foundation

The following are not allowed to stall manifest/provider scaffolding. Their affected claims remain suppressed until resolved:

| Item | Interim handling | Required before widening claims |
|---|---|---|
| Agoré runtime/features and privacy policy | Name, purpose, paused-development context and approved links only | Direct route/feature review and published approved privacy policy |
| Fake OS deployment | Experiment description and repository link; no live/unavailable assertion | Direct deployment check |
| Trading Tools data freshness | Name and high-level purpose only | Live provider test, timestamp/as-of semantics and supported-plan verification |
| Meayu deployment/source mismatch | Name and high-level purpose only | Confirm deployed commit or redeploy through separately authorized workflow |
| LUDIVON publication/indexing | Intended editorial scope only | Published article state plus deployment/indexing evidence |
| Testing Ground access | Exclude from initial visitor corpus; never share preview URL | Correct protection scope and successful unauthenticated/authorized access tests |
| Gemini project eligibility | Plan and code can be prepared without live provider calls | Owner-side AI Studio eligibility/quota check before integration test |

No production or access-control setting is to be changed as part of this evidence review without explicit authorization.

## 5. Authorization and cost gates

The following approvals remain distinct:

1. **Implementation authorization:** Phase A, Phase B and Gemini integration code are explicitly approved and implemented on `JJTGG-patch-1`. Phase D evaluation and broader visitor-experience work remain outside the current approval.
2. **Credential setup:** the owner will create/retrieve the Gemini key and configure `GEMINI_API_KEY`, `GEMINI_MODEL` and `AI_VISITOR_ASSISTANT_ENABLED` in Vercel Preview only. The key must not be shared in chat or committed.
3. **Cost authorization:** no paid model, service, plan, hosting upgrade or recurring charge is approved.
4. **Production authorization:** enabling the endpoint for public unauthenticated visitors or deploying the feature to Production still requires separate explicit approval.

The approval recorded on 2026-12-15 covers Phase B and Gemini integration code only; it does not extend to paid usage, Production activation or the remaining Phase D work.

## 6. Completion criteria

The MVP is ready for a production decision only when:

- Manifest schema, public-corpus compiler and retrieval tests pass.
- Every enabled fact has exact provenance and a current review state.
- Disclosure, citation and prompt-injection tests pass.
- Gemini account/model eligibility and applicable data terms are confirmed.
- Protected Preview tests pass with credentials kept server-side.
- Durable abuse controls, request budgets, monitoring and kill switch are implemented.
- Evaluation thresholds, accessibility, mobile behavior and non-AI fallback pass.
- A separate production review and authorization are completed.

**Current state:** Phase A and Phase B are implemented; Phase C code is implemented. The visitor corpus contains 30 approved records, but the assistant remains disabled until the owner configures `GEMINI_API_KEY`, `GEMINI_MODEL` and `AI_VISITOR_ASSISTANT_ENABLED=true` in Vercel Preview. No key has been received or used, no Gemini API request has been made, no Vercel environment variable has been changed, and no Production deployment or paid usage has been enabled.
