# JAYJAYTGG AI — Public Knowledge Records Draft

**Version:** 1.3  
**Status:** Documentation-only candidate records; not an application manifest and not enabled for retrieval  
**Date:** 2026-12-15  
**Repository:** JJTGG/JAYJAYTGG  
**Branch:** JJTGG-patch-1  
**Related documents:** [Owner Review Package](./OWNER-REVIEW-PACKAGE.md) · [Project Registry](./PROJECT-REGISTRY-DRAFT.md) · [Factual Verification Register](./FACTUAL-VERIFICATION-REGISTER.md) · [Knowledge Manifest Design](./KNOWLEDGE-MANIFEST-DESIGN.md)

## 1. Purpose and use boundary

This document converts owner-approved project classifications and first-pass evidence into candidate public knowledge records. It is a curation artifact for review and later implementation planning.

It is not a production manifest or application data module; it does not authorize automatic ingestion of repository fields, prove deployment availability, permit disclosure of internal project records or private sources, or authorize application, credential, infrastructure or deployment changes.

The public corpus may contain only the records and fields listed here after their evidence gates pass. Any unlisted field is denied by default. Internal-only registry records are maintained separately and are intentionally not enumerated in this public document.

## 2. Record contract

Each row is one candidate entity. The field allowlist is positive and exact. Evidence state is attached to each fact.

| State | Meaning | Retrieval treatment |
|---|---|---|
| Owner-confirmed | Explicit owner statement or approval | May be used within the approved boundary; never described as independently tested. |
| Source-supported | Repository or public portfolio source directly supports the claim | May be used with limitations; does not establish live deployment. |
| Corroborated | Multiple independent sources support the claim | May be used within their shared scope. |
| Unverified | Evidence absent or not inspected | Do not retrieve as a current factual claim. |
| Conflicted / stale | Sources disagree or are outdated | Suppress until reconciled. |
| Historical | True only for a dated past period | Use only with an explicit date/as-of qualifier. |

## 3. Candidate public records

| Record ID | Name / classification | Disclosure | Candidate allowed fields | Evidence and state | Mandatory limitations / denied claims |
|---|---|---|---|---|---|
| project:agore | Agoré — social platform | limited | name, purpose, lifecycle, websiteUrl, repositoryUrl | Purpose/URLs: portfolio source-supported. Development paused/site live: owner-confirmed. Vercel records a READY production deployment on 2026-12-13 whose commit matches current main; verified domain record exists. | Do not assert current features, privacy-policy approval, data handling or safety controls until checked. |
| project:ai-arena | AI Arena — multi-model AI workspace | limited | name, purpose, lifecycle, availability, websiteUrl, repositoryUrl | Public beta/accessibility: owner-confirmed 2026-12-15. Multi-model comparison purpose: portfolio/source-supported. BYOK and Hosted entry paths: current repository source-supported. Vercel records a READY production deployment on 2026-10-15 whose commit matches current main, plus a verified production domain; custom-domain SSO exemption is configured. Direct HTTP/function test not completed. Portfolio structured record and README retain stale BYOK-only/Hosted-in-development wording. | Do not claim exact model lineup, pricing, quotas, provider reliability, account/age eligibility or operational health without fresh verification. README and portfolio's structured BYOK-only status wording are stale. |
| project:trading-tools | Trading Tools — trading decision-support workspace | limited | name, purpose, lifecycle, websiteUrl, repositoryUrl | Purpose and active-development status: repository-supported. Vercel records a READY production deployment whose commit matches the latest inspected main revision, plus the configured custom domain. Password protection is off and SSO excludes custom domains. Direct HTTP, current feature behavior and market-data freshness remain unverified. | Public-facing record remains name and high-level purpose only. No profitability, predictive accuracy, investment performance, guaranteed outcomes, trading execution, live-data coverage or financial-advice claims. |
| project:meayu | Meayu — personalized digital-experience platform | limited | name, purpose, lifecycle, websiteUrl, repositoryUrl | High-level purpose and V0 foundation stage: owner-approved and repository-supported. Vercel's latest observed READY production deployment is from 2026-10-13 and does not match current main; current source/deployment alignment is unresolved. | Exclude private architecture, roadmap, contracts, implementation details and unsupported capability claims. |
| project:craftmish | Craftmish — knowledge and learning system | public | name, purpose, lifecycle, verifiedCapabilities, repositoryUrl | Main source supports learning areas, roadmaps, skills/concepts and a browser CSS practice lab. Vercel records a READY production deployment on 2026-10-28 whose commit matches current main, plus a verified domain. Runtime/functionality not independently tested. README stale. | No full LMS, learner accounts, certifications or persistent learner-progress claims. |
| project:testing-ground | Testing Ground — controlled technology experimentation environment | limited | name, purpose, lifecycle, verifiedCapabilities, repositoryUrl | Main source supports an experiment registry with one active Inalpha experiment and a manually dispatched sealed-holdout audit workflow. READY production deployment matches current main. Owner confirms the intended policy is restricted preview, but password protection is off, SSO excludes the custom domain, and inspected routes show no authentication gate. | **Do not expose an access-state claim or preview link until enforcement is corrected and direct access tests pass.** Restricted preview is the intended policy, not a currently verified deployed access condition. No general-purpose benchmark or production LLM/market-evaluation claims. |
| project:auren | AUREN — fictional storefront demonstration | public | name, purpose, classification, websiteUrl, repositoryUrl | Portfolio and repository source support storefront-demo purpose; fictional limitation owner-approved. Vercel records a READY production deployment on 2026-10-19 matching current main and a verified domain. | Must state fictional/demo only; not an operating commerce business. No real checkout, payment, fulfilment or live-inventory claims. |
| project:fake-os | Fake OS — browser desktop simulation | limited | name, purpose, classification, repositoryUrl | Repository supports browser desktop simulation. Deployment availability conflicted/unverified. | Not a real operating system. Do not claim currently live or unavailable until deployment is checked. |
| project:tgg-hub | TGG HUB — independent product ecosystem / umbrella layer | limited | name, purpose, lifecycle, websiteUrl, repositoryUrl | Owner-approved identity/positioning; public README provides supporting overview but may be stale. | Do not imply unified account/authentication exists; exclude private ecosystem plans and internal product details. |
| project:alvora | ALVORA — self-hosted developer-cloud platform | limited | name, purpose, lifecycle, availability | Branch-aware review found early prototype implementation beyond the previously documented planning-only stage. No production-ready or public deployment was verified. | Limited visitor wording: early-stage prototype, not production-ready, no public service availability verified. Do not expose implementation or architecture specifics. |
| project:buildtrace | BuildTrace — project-memory and continuity platform | limited | name, purpose, lifecycle, repositoryUrl | README says pre-implementation; Phase 0 validation is next milestone. | Not a usable or deployed application. Do not claim implemented capabilities. |
| project:nexvarin | NEXVARIN — infrastructure engineering project | limited | name, purpose, lifecycle, repositoryUrl | Owner context and README support active engine development; production readiness not established. | Exclude engine architecture, security model, operational configuration and unfinished capability details. |
| project:linkspan | LINKSPAN — integration and orchestration infrastructure | limited | name, purpose, lifecycle, repositoryUrl | Owner-selected public name and README support initial implementation/bootstrap stage. | Do not expose private architecture or claim completed capabilities. Name is not legally cleared or collision-free. |
| project:clutchtopup | ClutchTopUp — commercial top-up service rebuild | limited | name, purpose, lifecycle, repositoryUrl | Owner-confirmed rebuild/planning state; current README title-only. Vercel records a READY production deployment from 2026-09-24 on current main, but this predates the owner-confirmed rebuild direction and is not evidence of an operating current service. | Do not disclose supplier, wallet, payment, pricing, commercial or internal rebuild details. Do not claim an operating service. |
| project:ludivon | LUDIVON — gaming and technology publication | limited | name, purpose, lifecycle, repositoryUrl | Astro source defines article collections with draft/review/published/archived states; homepage renders only explicitly published articles. The latest inspected Roblox guide remains draft. CI run `43275589700` passed Astro diagnostics and static build/search-index generation. Indexing requires `PUBLIC_INDEXING_ENABLED=true` and `SITE_URL`; pre-launch config includes noindex protections. Actual published content count, deployment and launch state remain unverified. | Do not claim active publication, audience, indexing, published article count or regular output until content and runtime are verified. |
| project:packetstorm | PacketStorm — interactive system architecture and traffic simulator | limited | name, purpose, classification, repositoryUrl | README documents simulator purpose/features. Vercel records a READY production deployment on 2026-11-26 matching current main and a verified domain; runtime performance remains unverified. | Prototype/simulator only. No production-infrastructure, verified-performance or reliability claims. |
| project:blackbox | BLACKBOX — incident-response and engineering-operations prototype | limited | name, purpose, lifecycle, availability | Owner-approved 2026-12-15; experimental prototype, not production-ready. | Exclude architecture, agent implementation, authorization, execution mechanisms and operational details. |
| project:vortyx-t-0 | Vortyx-T-0 — event-driven decision-runtime prototype | limited | name, purpose, classification, repositoryUrl | Main source shows a control-room interface and event/state interaction. README title-only; broader behavior not verified. | Prototype only. No robustness, persistence guarantee, production behavior or autonomous decision-quality claims. |
| project:ecotrack-js | EcoTrack.js — environmental activity-tracking web demo | limited | name, purpose, classification, repositoryUrl | README says activity capture exists; emissions calculation and permanent persistence are not implemented. Latest main-branch GitHub Pages build and deploy workflow passed, but direct runtime behavior remains untested. | Preserve incomplete-functionality caveat. Do not claim calculated carbon footprint, durable storage or directly verified live availability. |
| project:ecotrack-py | EcoTrack.py — Python carbon-footprint toolkit | limited | name, purpose, lifecycle, verifiedCapabilities, repositoryUrl | Source contains transport, energy and diet calculations, an in-memory activity tracker, period summaries and a separate provenance-aware Decimal factor registry. Latest CI run `49301203301` passed 119 tests on Python 3.10–3.13 plus package build/installed-wheel smoke checks. | Default factors in the simple calculation path are illustrative starter values, not authoritative. Activity history is in-memory. No production-approved factor dataset is bundled; the Decimal factor engine is not exposed through the API. Do not claim validated emissions accuracy, durable activity storage, production-ready API or database-backed user histories. Keep separate from EcoTrack.js. |
| project:pasinux | pasinux — hobby x86 OS kernel / systems-learning project | public | name, purpose, classification, repositoryUrl | README describes hosted simulator and freestanding x86 kernel; boot/runtime not independently tested. | Hobby/learning project, not a general-purpose production operating system. |
| project:perpetual | Perpetual — self-updating dashboard and bounded self-repair experiment | limited | name, purpose, classification, repositoryUrl | Source documents a data dashboard, periodic refresh/rotation and bounded repair design. Two recent scheduled Pulse runs passed their fetch/test/heal/build/changelog and commit/push steps. | Experimental only. These runs do not establish continuous uptime or guaranteed autonomous repair. No production reliability or market-data accuracy claims. |
| project:self-updating-system | Self-Updating System — scheduled data pipeline and bounded self-repair experiment | limited | name, purpose, classification, repositoryUrl | Scheduled update workflow exists, but the three latest inspected runs failed because `DATA_SOURCE_URL` was missing; tests were skipped. Current self-repair workflow only creates an empty investigation branch/PR and does not generate a repair. | Experimental, not verified as operating. Do not claim successful scheduled ingestion, continuous automation, production reliability or autonomous repair. |
| project:alder-grove-schools | Alder Grove Schools — fictional school website demo | public | name, purpose, classification, repositoryUrl | README explicitly states the school is fictional and not operating. Vercel records a READY production deployment on 2026-10-26 matching current main. | Every answer must preserve fictional/non-operating disclaimer. No real school services or enrolment claims. |
| project:havenwell-pharmacy-demo | Havenwell Pharmacy Demo — fictional pharmacy website concept | public | name, purpose, classification, repositoryUrl | README supports frontend/demo purpose and explicitly says it is not an operating pharmacy. Vercel records a READY production deployment on 2026-10-26 matching current main. | Must state fictional/non-operating. No medicine ordering, prescription handling, patient accounts or clinical services. |
| project:cv-studio | CV Studio — local-first browser CV creation workspace | public | name, purpose, verifiedCapabilities, repositoryUrl | Owner-confirmed standalone project; README/product docs describe local-first editing, templates, JSON import/export and browser print/PDF. Vercel records a READY production deployment matching current main, and the latest inspected main-commit build workflow passed. Usability, accessibility and output quality remain untested. | No accounts, server-side CV storage, remote CV APIs or guaranteed print/PDF quality claims. |
| project:hello-world | Hello World — beginner learning site and practice-repository template | public | name, purpose, classification, repositoryUrl | README documents lessons/exercises for Git, GitHub and software-development basics. | Educational resource, not a commercial product. Describe only documented learning content. |
| project:trading-signal-dropper | Trading Signal Dropper — rule-based trading-signal experiment | limited | name, purpose, classification, repositoryUrl | Main branch contains a substantive TypeScript codebase and test directories, but its README is title-only, no CI workflow/run was found, and no test execution or live operation was verified. | No performance, profitability, predictive accuracy, reliability, live-operation, user-outcome or financial-advice claims. Public disclosure remains limited to identity and high-level purpose. |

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

**Not ready for ingestion.** Deployment metadata is now available for several projects, but this is not an HTTP or functional test. Remaining work:
1. Complete deployment/runtime checks where public availability or behavior is material.
2. Resolve Agoré and Fake OS source/deployment conflicts.
3. Verify current Trading Tools behavior and external-data limitations.
4. Verify LUDIVON's actual published content and deployment state; inspect and execute EcoTrack.py's tests and factor-engine validation in a controlled environment.
5. Validate source IDs, review dates and expiry policy for every candidate fact.
6. Attach exact source IDs, line ranges/commit SHAs, review dates and expiry policy to each fact.
7. Validate records against the versioned manifest schema and test that no denied field can enter visitor context.

No application implementation or deployment is authorized by this draft.
