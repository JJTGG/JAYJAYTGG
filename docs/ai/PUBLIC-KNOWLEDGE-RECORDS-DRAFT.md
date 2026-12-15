# JAYJAYTGG AI — Public Knowledge Records Draft

**Version:** 2.3  
**Status:** Curation reference for the wider candidate inventory; a conservative 30-record subset is implemented in `lib/ai/public-records.ts` and validated; Testing Ground and owner-only facts remain excluded  
**Date:** 2026-12-15  
**Repository:** JJTGG/JAYJAYTGG  
**Branch:** JJTGG-patch-1  
**Related documents:** [Owner Review Package](./OWNER-REVIEW-PACKAGE.md) · [Project Registry](./PROJECT-REGISTRY-DRAFT.md) · [Factual Verification Register](./FACTUAL-VERIFICATION-REGISTER.md) · [Knowledge Manifest Design](./KNOWLEDGE-MANIFEST-DESIGN.md)

## 1. Purpose and use boundary

This document converts owner-approved project classifications and first-pass evidence into candidate public knowledge records. It remains the curation reference for the wider candidate inventory. A conservative 30-record subset has been implemented in `lib/ai/public-records.ts`; not every candidate row or candidate field is enabled.

This document is not the application manifest and does not authorize automatic ingestion of repository fields, prove deployment availability, permit disclosure of internal project records or private sources, or authorize Production activation. Phase B corpus population and Gemini integration code have been separately approved and implemented on `JJTGG-patch-1`; credentials and live provider testing remain pending.

The public corpus may contain only the records and fields listed here after their evidence gates pass. Any unlisted field is denied by default. Internal-only registry records are maintained separately and are intentionally not enumerated in this public document.

## 2. Record contract

Each row is one candidate entity. The field allowlist is positive and exact. Evidence state is attached to each fact.

| State | Meaning | Retrieval treatment |
|---|---|---|
| Owner-confirmed | Explicit owner statement or approval | Owner-confirmed-only facts are suppressed from public compilation. A mixed-provenance fact is eligible only when a public non-owner source also supports it; private confirmation provenance is stripped. |
| Source-supported | Repository or public portfolio source directly supports the claim | May be used with limitations; does not establish live deployment. |
| Corroborated | Multiple independent sources support the claim | May be used within their shared scope. |
| Unverified | Evidence absent or not inspected | Do not retrieve as a current factual claim. |
| Conflicted / stale | Sources disagree or are outdated | Suppress until reconciled. |
| Historical | True only for a dated past period | Use only with an explicit date/as-of qualifier. |

## 3. Candidate public records

| Record ID | Name / classification | Disclosure | Candidate allowed fields | Evidence and state | Mandatory limitations / denied claims |
|---|---|---|---|---|---|
| project:agore | Agoré — social platform | limited | name, purpose, lifecycle, websiteUrl, repositoryUrl | Purpose/URLs: portfolio source-supported. Development paused/site live: owner-confirmed. Vercel records a READY production deployment on 2026-12-13 whose commit matches current main; verified domain record exists. Current capabilities are not yet verified for AI disclosure. | Do not assert current features, privacy-policy approval, data handling or safety controls until checked. |
| project:ai-arena | AI Arena — multi-model AI workspace | limited | name, purpose, lifecycle, availability, websiteUrl | Public beta/accessibility: owner-confirmed 2026-12-15. Multi-model comparison purpose: portfolio/source-supported. Vercel records a READY production deployment on 2026-10-15 whose commit matches current main. Direct HTTP/function test not completed. Portfolio structured record and README retain stale legacy status wording. | Do not claim detailed current capabilities, model lineup, pricing, quotas, provider reliability, account/age eligibility or operational health without fresh verification. README and portfolio status wording require reconciliation. |
| project:trading-tools | Trading Tools — trading decision-support workspace | limited | name, purpose | Purpose and active-development status: repository-supported. Vercel records a READY production deployment whose commit matches the latest inspected main revision. Direct HTTP, current feature behavior and market-data freshness remain unverified. | Public-facing record remains name and high-level purpose only. No profitability, predictive accuracy, investment performance, guaranteed outcomes, trading execution, live-data coverage or financial-advice claims. |
| project:meayu | Meayu — personalized digital-experience platform | limited | name, purpose, websiteUrl, repositoryUrl | High-level purpose and V0 foundation stage: owner-approved and repository-supported. Vercel's latest observed READY production deployment is from 2026-10-13 and does not match current main; current source/deployment alignment is unresolved. | Exclude private architecture, roadmap, contracts, implementation details and unsupported capability claims. |
| project:craftmish | Craftmish — knowledge and learning system | public | name, purpose, lifecycle, verifiedCapabilities, repositoryUrl | Main source supports learning areas, roadmaps, skills/concepts and a browser CSS practice lab. Vercel records a READY production deployment on 2026-10-28 whose commit matches current main, plus a verified domain. Runtime/functionality not independently tested. README stale. | No full LMS, learner accounts, certifications or persistent learner-progress claims. |
| project:testing-ground | Testing Ground — controlled technology experimentation environment | limited | name, purpose, lifecycle | Source review supports a controlled experimentation environment with preserved experiment evidence. READY production deployment matches current main. Owner confirms the intended policy is restricted preview; available evidence does not yet demonstrate enforcement or complete direct access tests. | **Do not expose an access-state claim or preview link until enforcement is corrected and direct access tests pass.** Restricted preview is the approved intended policy, but deployed enforcement remains unresolved. No general-purpose benchmark or production LLM/market-evaluation claims. |
| project:auren | AUREN — fictional storefront demonstration | public | name, purpose, classification, websiteUrl, repositoryUrl | Portfolio and repository source support storefront-demo purpose; fictional limitation owner-approved. Vercel records a READY production deployment on 2026-10-19 matching current main and a verified domain. | Must state fictional/demo only; not an operating commerce business. No real checkout, payment, fulfilment or live-inventory claims. |
| project:fake-os | Fake OS — browser desktop simulation | limited | name, purpose, classification, repositoryUrl | Repository supports browser desktop simulation. Deployment availability conflicted/unverified. | Not a real operating system. Do not claim currently live or unavailable until deployment is checked. |
| project:tgg-hub | TGG HUB — independent product ecosystem / umbrella layer | limited | name, purpose | Owner-approved identity/positioning. README supports the ecosystem-layer concept but its project status section is stale: it still labels Trading Tools, AI Arena and ClutchTopUp as “Coming Soon.” | Do not repeat stale project-status labels or imply unified account/authentication exists; exclude private ecosystem plans and internal product details. |
| project:alvora | ALVORA — self-hosted developer-cloud platform | limited | name, purpose, lifecycle, availability | Branch-aware review found early prototype implementation beyond the previously documented planning-only stage. No production-ready or public deployment was verified. | Limited visitor wording: early-stage prototype, not production-ready, no public service availability verified. Do not expose implementation or architecture specifics. |
| project:buildtrace | BuildTrace — project-memory and continuity platform | limited | name, purpose, lifecycle | Product remains pre-implementation. Branch-aware review found a separate Phase 0 workspace-validation prototype. Its branch-head CI run passed workspace typechecks/domain tests, web/API/mobile builds, Android Release APK compilation, Android emulator launch/UI check and iOS Simulator launch/inspection. | Not a usable or deployed application. Do not present the validation workspace as a completed product or claim completed end-to-end product workflows, authentication, offline sync, production database, deployment or licensing validation. |
| project:nexvarin | NEXVARIN — infrastructure engineering project | limited | name, purpose, lifecycle | Owner context and README support active engine development; production readiness not established. | Exclude engine architecture, security model, operational configuration and unfinished capability details. |
| project:linkspan | LINKSPAN — integration and orchestration infrastructure | limited | name, purpose, lifecycle | Owner-selected public name and README support initial implementation/bootstrap stage. | Do not expose private architecture or claim completed capabilities. Name is not legally cleared or collision-free. |
| project:clutchtopup | ClutchTopUp — commercial top-up service rebuild | limited | name, purpose, lifecycle | Owner-confirmed rebuild/planning state; current README title-only. Vercel records a READY production deployment from 2026-09-24 on current main, but this predates the owner-confirmed rebuild direction and is not evidence of an operating current service. | Do not disclose supplier, wallet, payment, pricing, commercial or internal rebuild details. Do not claim an operating service. |
| project:ludivon | LUDIVON — gaming and technology publication | limited | name, purpose | Main branch contains 15 article records and one author record; all are draft, with no published articles. Astro diagnostics/static build CI passed, but public deployment/runtime and indexing are unverified. | Visitor-facing claims remain limited to name and intended editorial scope. Do not claim published content, active publication, audience, indexing or launch. |
| project:packetstorm | PacketStorm — interactive system architecture and traffic simulator | limited | name, purpose, classification | README documents simulator purpose/features. Vercel records a READY production deployment on 2026-11-26 matching current main and a verified domain; runtime performance remains unverified. | Prototype/simulator only. No production-infrastructure, verified-performance or reliability claims. |
| project:blackbox | BLACKBOX — incident-response and engineering-operations prototype | limited | name, purpose, classification, lifecycle, availability | Owner-approved 2026-12-15; experimental prototype, not production-ready. | Exclude all detailed implementation, architecture and operational information. |
| project:vortyx-t-0 | Vortyx-T-0 — event-driven decision-runtime prototype | limited | name, purpose, classification | Main source shows a control-room interface and event/state interaction. README title-only; broader behavior not verified. | Prototype only. No robustness, persistence guarantee, production behavior or autonomous decision-quality claims. |
| project:ecotrack-js | EcoTrack.js — environmental activity-tracking web demo | limited | name, purpose, classification | README says activity capture exists; emissions calculation and permanent persistence are not implemented. Latest main-branch GitHub Pages build and deploy workflow passed, but direct runtime behavior remains untested. | Preserve incomplete-functionality caveat. Do not claim calculated carbon footprint, durable storage or directly verified live availability. |
| project:ecotrack-py | EcoTrack.py — Python carbon-footprint toolkit | limited | name, purpose | Source confirms an implemented Python carbon-footprint toolkit prototype with calculation and activity-tracking components. Test and production operating status must not be inferred from the repository description alone. | Keep separate from EcoTrack.js. Do not claim scientifically validated emissions accuracy, production-approved data, durable activity storage or a production-ready hosted service. Visitor-facing disclosure remains name and high-level purpose only. |
| project:pasinux | pasinux — hobby x86 OS kernel / systems-learning project | public | name, purpose, classification, repositoryUrl | README describes a hosted simulator and freestanding x86 kernel with boot, scheduling, networking and filesystem work. No independent boot/runtime test or successful CI run was verified in this pass. | Hobby/learning project, not a general-purpose production operating system. Do not present README-described kernel capabilities as independently tested. |
| project:perpetual | Perpetual — self-updating dashboard and bounded self-repair experiment | limited | name, purpose, classification | Repository evidence supports an experimental self-updating dashboard and bounded self-repair concept. | Experimental only. Do not claim uninterrupted operation, production reliability, market-data accuracy or guaranteed autonomous repair. |
| project:self-updating-system | Self-Updating System — scheduled data pipeline and bounded self-repair experiment | limited | name, purpose, classification | Repository documents a scheduled data-pipeline and bounded repair experiment; current operational status is not verified. | Experimental only. Do not claim successful continuous ingestion, production reliability or autonomous repair. |
| project:alder-grove-schools | Alder Grove Schools — fictional school website demo | public | name, purpose, classification | README explicitly states the school is fictional and not operating. Vercel records a READY production deployment on 2026-10-26 matching current main. | Every answer must preserve fictional/non-operating disclaimer. No real school services or enrolment claims. |
| project:havenwell-pharmacy-demo | Havenwell Pharmacy Demo — fictional pharmacy website concept | public | name, purpose, classification | README supports frontend/demo purpose and explicitly says it is not an operating pharmacy. Vercel records a READY production deployment on 2026-10-26 matching current main. | Must state fictional/non-operating. No medicine ordering, prescription handling, patient accounts or clinical services. |
| project:cv-studio | CV Studio — local-first browser CV creation workspace | public | name, purpose, verifiedCapabilities, repositoryUrl | Owner-confirmed standalone project; README/product docs describe local-first editing, templates, JSON import/export and browser print/PDF. Vercel records a READY production deployment matching current main, and the latest inspected main-commit build workflow passed. Usability, accessibility and output quality remain untested. | No accounts, server-side CV storage, remote CV APIs or guaranteed print/PDF quality claims. |
| project:hello-world | Hello World — beginner learning site and practice-repository template | public | name, purpose, verifiedCapabilities, repositoryUrl | Source documents seven beginner guides and matching exercises. The learning site stores lesson completion in browser localStorage; no accounts or server-side progress are present. Public runtime/deployment not independently checked. | Educational resource, not a commercial product or account-based learning platform. Describe only documented content and local-browser progress behavior. |
| project:trading-signal-dropper | Trading Signal Dropper — rule-based trading-signal experiment | limited | name, purpose, classification | Repository source supports the identity and high-level purpose of a rule-based trading-signal experiment. Test execution and live operation are not verified. | No performance, profitability, predictive accuracy, reliability, live-operation, user-outcome or financial-advice claims. Public disclosure remains limited to identity and high-level purpose. |

## 4. Related records that are not standalone owned products

| Record ID | Entity | Candidate allowed fields | Treatment |
|---|---|---|---|
| component:agore-android | Agore-Android | name, relationship, repositoryUrl | Component/companion under Agoré unless owner establishes an independent product. |
| contribution:inalpha-pr-257 | Inalpha contribution | repositoryName, contributionSummary, pullRequestUrl, attribution | PR #257 merged on 2026-11-06. Exact scope: proposed E1 search-accounting/evaluation-evidence contract documentation plus a run-scoped exact candidate-source lookup integration test. It did not implement runtime accounting, statistical integration, DSR/PBO, LLM behavior or execution/authorization changes. External contribution, not an owned product. |
| collaboration:beyond-the-page | Beyond the Page | None in initial MVP | Excluded from initial AI answers. Preserve collaborator story ownership and text-only permission if separately reconsidered. |

The portfolio repository and profile identity repositories are not standalone product records.

## 5. Global retrieval constraints

- Only public or limited records can enter a public corpus; each field must also be explicitly allowlisted.
- Unverified or conflicted fields are not retrieved as current facts.
- Owner-confirmed facts are never described as independently tested.
- A URL in a README or portfolio record is not evidence that a deployment is reachable.
- Private/internal project names, private GitBook material, private repository paths, personal context and prior conversations are excluded from public retrieval.
- No direct contact details are included; visitors should be directed to the public Contact page.
- /character and /world are excluded from this corpus.
- Partner and affiliate relationships are excluded from the initial MVP corpus.
- Answers about experiments, fictional demos, prototypes, unfinished products or restricted previews must retain their limitations.
- Model output cannot widen disclosure or field allowlists.

## 6. Readiness status

**Curation baseline complete; a conservative 30-record subset is implemented and enabled only behind the protected Preview route.** The wider candidate inventory remains a review reference. Testing Ground is excluded pending access-control remediation. Unresolved evidence is handled through field suppression rather than optimistic inference.

### 6.1 Suppress or omit uncertain fields — not a project-wide blocker

- **Agoré:** retain only name, purpose, paused-development context and approved public links. Omit capability, privacy-policy and live-availability claims until directly checked.
- **Fake OS:** retain the bounded browser-desktop experiment description and repository link. Omit live/unavailable status until deployment is directly checked.
- **Trading Tools:** retain name and high-level decision-support purpose only. Do not retrieve market quotes, live-data coverage, freshness, supported instruments, performance or profitability claims. Twelve Data is source-identified, but live provider behavior and quote freshness are not verified.
- **Testing Ground:** retain name and high-level purpose only. Do not expose access state, preview URLs or any claim that the restriction is enforced. The owner-approved policy is restricted preview; deployment configuration indicates a likely enforcement gap. This project is excluded from the initial visitor corpus until the access-control gap is remediated and tested.
- **Meayu:** retain name and high-level purpose only; do not present current-main capabilities as deployed while production deployment metadata is older.
- **LUDIVON:** retain name and intended editorial scope only. Do not claim published articles, launch, indexing or audience while all inspected articles remain drafts and deployment is unverified.
- **Other untested demos and prototypes:** retain only their explicitly approved bounded identity/purpose fields and their limitations. No live availability or runtime capability is inferred from CI or deployment metadata.

These omissions are deliberate policy outcomes, not reasons to delay the implementation foundation.

### 6.2 Required before any record enters the production retrieval corpus

1. Convert each selected candidate into a machine-readable record with a stable ID and exact field allowlist.
2. Attach a stable source ID to every factual field. Record exact repository path/ref/commit or canonical public URL and observation date. Owner-confirmed-only facts are suppressed; a mixed-provenance fact is public only when a public non-owner source independently supports it, and private confirmation provenance is stripped.
3. Apply a defined review interval to time-sensitive facts. Expired facts are suppressed, not automatically refreshed or inferred.
4. Validate the records against the versioned schema and reject unknown fields, duplicate IDs, invalid timestamps, missing provenance and disallowed disclosure levels.
5. Test that internal/hold records, excluded fields, direct contact details and unapproved sources cannot enter model context.
6. Validate model-returned citations against the exact source IDs retrieved for that request.
7. Keep the initial corpus deliberately small. Add projects only when their own field-level evidence is ready; complete registry coverage does not require every project to be retrievable on day one.

The 28 project records plus related component/contribution/collaboration records are curation entries, not 30 enabled AI facts. Their presence does not bypass these checks.

This draft is not an authorization instrument. Phase B corpus implementation and Gemini integration code are approved and implemented on `JJTGG-patch-1`. No API key has been received or used, no Gemini API request has been made, no Vercel environment variable has been changed, and no Production deployment or paid usage has been enabled.
