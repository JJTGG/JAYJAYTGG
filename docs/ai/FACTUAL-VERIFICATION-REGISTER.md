# JAYJAYTGG AI — Factual Verification Register

**Version:** 3.3  
**Status:** Current source, workflow and deployment evidence reconciled across the reviewed projects; Testing Ground restricted-preview enforcement and direct runtime verification remain outstanding; not yet an ingestion manifest  
**Review date:** 2026-12-15  
**Repository:** `JJTGG/JAYJAYTGG`  
**Branch:** `JJTGG-patch-1`  
**Related documents:** [Owner Review Package](./OWNER-REVIEW-PACKAGE.md) · [Project Registry](./PROJECT-REGISTRY-DRAFT.md) · [Knowledge Corpus Audit](./KNOWLEDGE-CORPUS-AUDIT.md) · [Knowledge Manifest Design](./KNOWLEDGE-MANIFEST-DESIGN.md)

## 1. Purpose and verification standard

This register reconciles approved project descriptions against the current portfolio source records, repository documentation inspected during this pass, owner-confirmed status context, and available public evidence.

It does **not** treat a README, portfolio status label, deployment URL, search result, or owner memory as interchangeable proof:

- **Repository-backed:** the current source repository contains the described documentation or implementation evidence.
- **Portfolio-backed:** the structured portfolio record contains the claim. This proves what the website currently declares, not that the claim remains true.
- **Owner-confirmed:** the owner explicitly supplied a current status or boundary.
- **Externally corroborated:** a public third-party source independently describes the project. This does not establish the current deployment state.
- **Live-verified:** the actual public deployment was successfully accessed and its relevant behavior checked.
- **Unverified / conflicting:** the available evidence is incomplete or contradictory. Suppress the affected current claim from AI answers.

**Important limitation:** direct HTML retrieval of the public project URLs failed in the available browser retrieval. Read-only Vercel account metadata was therefore used to verify the existence of production deployment records, their READY state, deployed Git commit and verified project-domain records. This is deployment-control-plane evidence, not an independent HTTP/content or functional test. Do not equate a READY deployment with verified application behavior.

No application source, public project content, credentials, infrastructure, or deployment settings were changed.

## 2. High-priority findings

| ID | Finding | Evidence | AI treatment |
|---|---|---|---|
| FV-01 | AI Arena is publicly accessible in beta, per owner correction. The current main-branch app source contains BYOK and Hosted entry paths; the README and the portfolio's structured project record still describe an older BYOK-only public offering and say Hosted Arena is a separate development track. | Owner correction (2026-12-15); `JJTGG/ai-arena/app/page.tsx`; `app/arena/page.tsx`; `app/hosted/page.tsx`; `app/guide/page.tsx`; `README.md`; `JJTGG/JAYJAYTGG:lib/portfolio/projects.ts`. | **Availability owner-confirmed and Vercel metadata-corroborated; capabilities source-supported but not HTTP/functional-tested.** Preserve Public + Beta. Treat the old `Beta · Public BYOK` status label and BYOK-only/Hosted-in-development statements as stale; do not silently edit public portfolio source in this documentation pass. Do not describe exact model lineup, pricing, quotas, eligibility or current operational health without fresh runtime verification. |
| FV-02 | Agoré's portfolio record says Beta/Public, while its repository README calls it pre-release software under active development. The privacy-policy document is version 0.2 and explicitly marked draft/not approved; the legal layout links to `/privacy`, but the expected `app/(legal)/privacy/page.tsx` route file was not found. | Portfolio record; `JJTGG/Agore/README.md`; `JJTGG/Agore/docs/privacy-policy.md`; `JJTGG/Agore/app/(legal)/layout.tsx`. | Owner context says the site is live and development is paused. Treat the README's active-development wording as stale until reconciled. Do not imply the privacy policy is approved or that the linked privacy route is implemented. |
| FV-03 | Fake OS's portfolio record says Unavailable, but its repository README advertises a GitHub Pages live demo. The main branch contains the complete browser desktop app shell, manifest and service worker; a `gh-pages` branch was not found. | `lib/portfolio/projects.ts`; `JJTGG/fake-os/README.md`; `index.html`; `manifest.webmanifest`; `sw.js`; GitHub ref lookup for `gh-pages` returned no commit. | **Conflict remains.** GitHub Pages could be configured from the main branch, so absence of a `gh-pages` branch does not prove the site is offline. Direct HTTP access and Pages configuration remain unverified. Preserve owner/portfolio status as Unavailable and suppress live-availability claims until tested. |
| FV-04 | Testing Ground's README is stale: it says the first experiment is pending, but current main contains an experiment registry, run reader, Inalpha experiment records and a manually dispatched sealed-holdout audit workflow. | README; `core/registry.ts`; `experiments/registry.json`; `app/page.tsx`; `app/experiments/page.tsx`; `core/results/reader.ts`; `.github/workflows/inalpha-sealed-holdout-evaluation.yml`. | **Source-supported; deployment metadata corroborated.** The registry contains one active experiment (Inalpha); the sealed-holdout workflow is manually dispatched, not push CI. Vercel reports a READY production deployment matching main. Owner has reconfirmed the intended access policy is **restricted preview**. Available configuration/source evidence does not demonstrate that this policy is enforced. Keep access status and preview links out of visitor-facing claims until protection is remediated and tested. Detailed access-control configuration is intentionally not reproduced in this public register. |
| FV-05 | Craftmish's README is title-only, but the main-branch source contains a learning-content home, knowledge-area routes, skills, roadmaps, and a browser-based CSS layout practice lab. | README; `src/app/page.tsx`; `src/app/practice/page.tsx`; `src/app/practice/css-card-layout/page.tsx`; `src/app/roadmaps/page.tsx`; `src/app/skills/[slug]/page.tsx`. | **Resolved at source level.** The learning and CSS-practice description is supported by implementation. Do not claim a complete LMS, learner accounts, certifications or persistent learner progress without further evidence. Runtime availability not tested. |
| FV-06 | The About page explicitly displays `2019`; owner context places the programming start around 2018. | `app/about/page.tsx`, line containing the displayed year; owner-provided context. | Keep exact start year out of AI answers until the public timeline is reconciled. |
| FV-07 | AUREN's repository README describes a fashion/lifestyle storefront with product catalogue and direct WhatsApp ordering, while the approved portfolio boundary identifies it as a fictional storefront demonstration without a functioning commerce backend. Vercel records a READY production deployment matching the inspected main commit, with password and SSO protection disabled. | `JJTGG/auren-store/README.md`; `app/page.tsx`; `data/products.ts`; Vercel deployment `dpl_33iBpjyYy38HHAXh6kfWpchbJ4to`, commit `4895a12a45880a2eb875a93f2b84c53fa91c097c`. | **Deployment metadata corroborated; HTTP/functional behavior not tested.** Use the fictional-demo framing and explicit no-operating-business/no-production-commerce-backend limitation. Do not imply a real operating shop or production order/payment management. |
| FV-08 | The portfolio's Beyond the Page collaboration record permits text-only presentation and assigns creative/story ownership to the collaborator. | `lib/portfolio/collaborations.ts`. | Do not include in the initial AI corpus under the approved package. If reconsidered later, preserve text-only permission and attribution exactly. |
| FV-09 | Inalpha PR #257 is a merged external contribution. It adds a proposed E1 search-accounting/evaluation-evidence contract document and a run-scoped exact candidate-source lookup integration test. | Portfolio contribution record; GitHub PR #257 API record and changed-file patch; merge commit `fe3a4e030ee7ea498615992462c4a6b0dc2d5849`. | **Merged and scope verified.** Public summary may state the exact documentation/test contribution and link to the PR. Do not claim implementation of runtime accounting, statistical integration, DSR/PBO, LLM behavior or execution/authorization changes. PR body says the integration test was not independently executed locally; do not claim independent test success. |
| FV-10 | EcoTrack.py is more implemented than its README's early proposed examples imply. The repository contains a working in-memory activity tracker, calculation functions, summary generation and tests; it also contains a separate provenance-aware Decimal factor engine and initial factor-catalog persistence design. | Source files and test files listed below; GitHub Actions run `49301203301` on commit `047bc3e4bb61453e038de14d7fd2126ce0c4f9cc`. | **Source-supported and CI-verified.** The latest push workflow passed 119 tests on each Python 3.10, 3.11, 3.12 and 3.13 job; package build, metadata validation, installed-wheel smoke test and dependency checks also passed. The simple tracker uses illustrative default factors and keeps activities in process memory only. The newer Decimal factor engine has no bundled production-approved factor dataset, and its API is not exposed. PostgreSQL runtime integration, approval workflow and durable activity persistence remain unverified/not implemented. Do not claim validated emissions accuracy, production datasets, durable user histories or a complete hosted service. |
| FV-11 | LUDIVON's current main-branch content inventory contains 15 article files across its two collections; every article is marked `draft`, and the author record is also draft. The homepage renders only explicitly published articles. The latest validation workflow passed, but no published article or public launch was verified. | `src/content.config.ts`; `src/pages/index.astro`; `astro.config.mjs`; all Markdown files under `src/content/android-gaming/` and `src/content/game-guides/`; `src/content/authors/tgg-hub.md`; workflow run `43275589700`. | **Content states and CI verified; public deployment and runtime remain unverified.** All 15 current article records have `status: draft`; none has a publication date. The author collection record is also draft. The static build/search-index workflow passed. Indexing protections include global `noindex, nofollow` and no sitemap unless `PUBLIC_INDEXING_ENABLED=true` with `SITE_URL`. Do not claim published content, active publication, public indexing, audience or launch. |
| FV-12 | Trading Tools remains an actively developed trading decision-support product. Its README describes calculators, market views and a workspace, but individual features, market-data freshness and operational health are not established by repository text alone. The latest production deployment matches the latest inspected `main` commit. | `JJTGG/trading-tools:README.md`; `package.json`; `src/server/billing.js`; read-only Vercel deployment metadata; deployment commit `00b3c81ec889e236910f3d6a14e94ac2bbfecb01`. | **Product purpose and deployment metadata verified; HTTP/runtime and market-data behavior unverified.** The public knowledge allowlist remains name and high-level purpose only. Do not claim live market coverage, data freshness, completed subscription/billing functionality, performance or profitability without separate verification. |
| FV-13 | Testing Ground's intended access policy is confirmed as **restricted preview** (owner reconfirmed 2026-12-15). Inspected deployment metadata and application source do not establish that the intended access restriction is enforced. | Owner reconfirmation (2026-12-15); `app/page.tsx`; `app/experiments/page.tsx`; `app/layout.tsx`; `core/registry.ts`; `experiments/registry.json`; Vercel project/deployment metadata (preview hostname withheld). | **Policy owner-confirmed; enforcement unresolved.** Direct unauthenticated/authenticated runtime tests could not be completed through the available verification channel. Do not represent the deployment as protected or visitor-accessible, and do not publish its preview URL until access protection is remediated and tested. Detailed access-control configuration is intentionally withheld from public documentation. |
| FV-14 | Self-Updating System's scheduled ingestion is configured, but its latest inspected scheduled runs failed before tests because the required `DATA_SOURCE_URL` secret was empty/missing. The separate self-repair workflow is currently a stub: it creates an empty investigation branch and PR rather than generating a repair. | `JJTGG/self-updating-system:README.md`; `.github/workflows/update.yml`; `.github/workflows/self-repair.yml`; `app/run_once.py`; scheduled workflow runs `49560723202`, `49358897877`, `49199416380`; job log `152599371228`. | **Source and workflow evidence verified; current automation not healthy.** All three inspected scheduled runs failed at `Fetch and update` with `Missing environment variable: DATA_SOURCE_URL`; tests and commit steps were skipped. A separate latest push-triggered deployment workflow also failed; job details were unavailable. Do not claim continuously operating automation, successful scheduled data refresh or working autonomous repair. Do not expose secret values; only the missing-variable fact is recorded. |
| FV-15 | Perpetual's source defines a data dashboard with 15-minute refresh, periodic visual rotation and a bounded repair engine. The 20 most recent inspected scheduled Pulse runs on `main`, spanning 2026-12-05 through 2026-12-15, all completed successfully. | `JJTGG/perpetual:README.md`; `.github/workflows/pulse.yml`; `.github/workflows/ci.yml`; `scripts/pulse.sh`; `src/app/page.tsx`; GitHub Actions scheduled-run history on `main`, latest run `49456664543` (2026-12-15T03:38:51Z). | **Source-supported; 20 most recent scheduled Pulse runs verified successful.** The latest inspected run passed npm install, pulse (fetch/test/heal/build/changelog), commit/push and incident-close steps. This gives stronger recent operational evidence but does not establish uninterrupted uptime, guaranteed cadence, production reliability or autonomous-repair success rates. No production uptime/market-data accuracy claims. |
| FV-16 | PacketStorm's latest inspected main revision has a successful CI run covering lint, tests and production build. This verifies that pipeline run only; deployment metadata exists but runtime performance and simulator behavior remain untested. | `JJTGG/PacketStorm` commit `922496a0e56d78268c6b9145178f7bf5cb4a431a`; workflow run `45812653657`; job `139884205646`. | **CI-verified for the inspected revision.** Lint, test and build steps passed. Preserve simulator/prototype framing; do not claim production infrastructure, load capacity, performance targets or real network traffic fidelity without dedicated runtime validation. |
| FV-17 | Vortyx-T-0's latest inspected main revision has a successful test workflow. Its README remains title-only, so product purpose and implementation claims must remain tied to the inspected source and approved prototype boundary. | `JJTGG/Vortyx-T-0` commit `5a9a2c3eddf914ef236c6baae4c365c347b85586`; workflow run `38415082191`; job `115357264590`. | **Test workflow passed for the inspected revision.** This does not establish production reliability, persistence guarantees or live deployment. Keep public description limited to the approved event-driven decision-runtime prototype framing. |
| FV-18 | ALVORA's earlier planning-only lifecycle description is stale: branch-aware source inspection found an early implementation prototype beyond the previous planning-only stage. The inspected prototype revision passed formatting, vet and tests. | Public repository branch and workflow evidence inspected; Go workflow run `46294731931` and job `141446009176` (2026-11-29). | **Prototype evidence and CI verified; no production readiness or public runtime established.** Keep technical architecture and implementation specifics internal. Public lifecycle wording is bounded to “early prototype / not production-ready.” |
| FV-19 | BLACKBOX's substantive experimental implementation exists outside the default branch; `main` remains only the initial commit. The latest inspected implementation-branch workflow passed the full test suite and syntax compilation across Python 3.11–3.14. | Public repository branch-head and GitHub Actions run evidence; workflow run `43721472638`; four Python matrix jobs. | **Branch-aware source evidence and CI verified; still experimental and not production-ready.** All four Python matrix jobs passed syntax compilation and automated tests on 2026-11-15. Do not imply the implementation is on main or live/deployed. Continue the owner-approved limited disclosure: purpose, prototype classification and experimental/not-production-ready stage only. Keep architecture, agents, authorization, execution and operational details internal. |
| FV-20 | Agoré's latest inspected production commit has a successful CI workflow covering regression tests, TypeScript checks, production build and dependency audit. The audit recorded 0 high, 0 critical, 1 moderate and 0 low vulnerabilities against its configured threshold. | `JJTGG/Agore` commit `73f399ed366ff5a91fa8e734c0dbee21a9e32b28`; workflow run `49173477989`; job `151269476547`; job log. | **CI evidence verified.** Regression tests, TypeScript, production build and audit threshold all passed on 2026-12-13. One moderate dependency vulnerability was reported; no high or critical vulnerabilities were reported. This is build/CI evidence, not proof every deployed feature or route works. Preserve the existing privacy-policy and missing-legal-route caveats. |
| FV-21 | Trading Signal Dropper is more than a title-only repository: `main` contains a TypeScript application, strategy/data/backtest modules and tests. The README remains title-only, and no CI workflow or completed workflow run was found for the current main commit. | `JJTGG/Trading-Signal-Dropper` main `1b2d9947498e444ac6bda95c9fe74fe1921f7ec7`; `package.json`; `src/index.ts`; `tests/`; GitHub Actions run lookup for main commit returned no runs; root has no `.github` workflow directory. | **Source implementation present; test execution, CI, live operation and all performance are unverified.** Keep the owner-approved limited public treatment to identity and high-level experiment purpose only. Do not claim signal quality, profitability, win rate, predictive accuracy, reliability, current live operation or investment advice. |
| FV-22 | EcoTrack.js's latest inspected main commit has a successful GitHub Pages workflow: static build, artifact upload and deploy steps all passed. The README still explicitly limits the app to recording activity and says emissions calculations, durable submissions and database integration are not implemented. | `JJTGG/EcoTrack.js:README.md`; `.github/workflows/deploy.yml`; main commit `472179737584a8bf22a39f7469375d4cda1ed708`; workflow run `49268790071`; jobs `151581358288` and `151581580774`. | **Static build and Pages deployment workflow passed; app behavior not directly tested.** Preserve the activity-capture demo boundary. Do not claim carbon calculations, permanent persistence, database-backed history, validated emissions results or a live reachable site without direct checks. |
| FV-23 | CV Studio's latest inspected main commit has a successful GitHub Actions build workflow, and Vercel records a READY production deployment matching the same main commit. The README describes a browser-local CV workspace with local storage, templates, JSON import/export and browser print/PDF; no account or server-side CV storage is claimed. | `JJTGG/cv-generator:README.md`; `package.json`; main commit `25713fc26126f9eddba8007c35d924ec8c48b6a0`; workflow run `48550770315`; job `149166852173`; Vercel deployment `cv-generator-dusky-ten.vercel.app`. | **Source and build/deployment metadata verified; usability, accessibility, document quality and actual print/PDF output not functionally tested.** Public claims may use the documented bounded feature set. Preserve local-first privacy boundary; do not imply accounts, server storage, remote CV APIs or guaranteed output quality. |

## 3. Curated portfolio catalogue — current source reconciliation

**AI Arena source correction:** the prior AI Arena row in this register incorrectly treated it as unavailable. The owner confirms public beta availability. The current `JJTGG/ai-arena` `main` branch also contains the newer BYOK and Hosted application paths; its README is stale and still describes an earlier BYOK-only phase. Vercel confirms a verified production domain and a READY production deployment whose deployed commit matches current main. Direct HTML retrieval still failed, so user-facing HTTP behavior has not been independently tested.

The About page source was fetched from `JJTGG-patch-1` at blob SHA `701235fca870bc24015fb5bdfeecfcac671bcb40`; the displayed `2019` value occurs in its rendered timeline content.

The current `lib/portfolio/projects.ts` contains eight records. These are structured portfolio declarations, not proof of current deployment or current behavior. The file was fetched from `JJTGG-patch-1` at blob SHA `2c34d5dd8883a660257fbdba1f01207249b918c9`.

| Project | Portfolio source record | Other evidence checked | Verification result | Current AI handling |
|---|---|---|---|---|
| Agoré | Beta / Public / Featured | Repository README describes pre-release software, active development, and an unapproved privacy-policy draft. Owner context: website live, development paused. | **Conflicting/stale.** Public site reachability and actual feature behavior not independently verified in this pass. | Limited, owner-approved boundary; describe the project and paused development only. Do not list capabilities as currently working until rechecked. Preserve 18+ self-attestation limitation and privacy-policy caveat. |
| AI Arena | Beta / Public / Featured | Owner confirms publicly accessible beta. Current `main` source contains BYOK and Hosted paths; README is stale. | **Availability owner-confirmed; source-backed paths not live-tested.** | Limited; name, high-level AI experimentation purpose, public beta status and approved public URL. Avoid exact model lineup, pricing, quotas, eligibility and reliability claims until tested. |
| Trading Tools | Beta / Public / Featured | Repository README describes a trading decision-support workspace; latest Vercel production deployment matches the latest inspected `main` commit. | **Purpose and deployment metadata corroborated; live features and market-data freshness unverified.** | Limited; name and high-level purpose only. No performance, profitability, predictive-accuracy, trading-execution or live-data coverage claims. |
| Meayu | In development / Public / Catalogue | Repository README calls the project V0 Foundation and describes an incremental build. Owner-approved planning context says the wider architecture is approved conceptually; public marketing foundation exists. | **Lifecycle supported; implementation scope must not be conflated with the approved architecture.** | Limited; high-level purpose and public marketing availability only. No private architecture or roadmap details. |
| Craftmish | In development / Public / Catalogue | README is title-only, but main-branch source includes learning areas, roadmaps, skill/concept content and an interactive CSS layout practice lab. | **Source-supported; runtime not tested.** | Limited/public bounded description of a developing knowledge and learning system with content and a CSS practice lab. No full LMS, learner account, certification or persistent progress claims. |
| Testing Ground | In development / restricted preview (owner-confirmed policy; enforcement unresolved) | Main source contains an experiment registry with one active Inalpha experiment and a manually dispatched sealed-holdout audit workflow. Vercel reports a READY production deployment matching main; available evidence does not demonstrate enforcement of the owner-confirmed restricted-preview policy. | **Source and deployment metadata verified; access enforcement and direct runtime tests unresolved.** | Limited. Do not publish access claims or preview links until enforcement is remediated and tested. No general-purpose benchmark or production LLM/market claims. |
| AUREN | Experiment / Public / Catalogue | Repository README lists storefront features; portfolio record explicitly says fictional demo and no functioning commerce backend. | **Demo scope corroborated; current deployment not live-verified.** | Public, bounded; fictional storefront demonstration only, with explicit commerce limitations. |
| Fake OS | Experiment / Unavailable / Catalogue | README advertises `https://jjtgg.github.io/fake-os/` and describes an installable browser desktop with local browser storage. | **Availability conflict; deployment not live-verified.** | Limited; browser desktop experiment, not a real operating system. Do not say it is live or unavailable without a fresh check; current record remains Unavailable pending verification. |

### 3.1 Source-level corrections required before ingestion

These are not authorized public-site edits. They are reconciliation tasks for a later source-maintenance pass:

1. Reconcile the AI Arena portfolio source record and README with the owner-confirmed Public + Beta status and current BYOK/Hosted entry paths. This is a future public-source maintenance task, not a change authorized in this documentation-only pass. Verify the exact live capability surface before publishing detailed claims.
2. Reconcile Agoré's repository README with owner-confirmed paused development and the current state of the public site. Keep the privacy-policy draft caveat until a published, approved policy is verified.
3. Reconcile Fake OS's README demo claim with actual deployment availability.
4. Resolve Testing Ground's restricted-preview enforcement gap. The intended policy is owner-confirmed, but the available deployment/source evidence does not establish protection. Direct authenticated and unauthenticated runtime tests remain outstanding.
5. Inspect Craftmish source and public routes; document the actual current learning content and CSS practice implementation or remove unsupported capability claims.
6. Keep the About-page start year excluded from AI answers. Do not alter the public About page in this pass.

## 4. Additional approved project records — first-pass evidence state

The following status summaries are drawn from the approved owner review package, previously inspected public repository material, and owner-confirmed project context. Where this register does not identify a current source file or deployment test, treat the statement as a provisional evidence summary, not a live verification.

| Project | Approved classification / disclosure | Evidence state | Verification gate before ingestion |
|---|---|---|---|
| TGG HUB | Independent ecosystem layer; Limited | Public repository and portfolio About/TGG HUB page establish the ecosystem role. Current site availability not live-verified. | Verify current public page, current ecosystem wording and project list. |
| BuildTrace | Project-memory/continuity platform; pre-implementation; Limited | Current README explicitly says pre-implementation and that Phase 0 validation is the next milestone; repository has documentation and validation branches. | Recheck implementation branches before future status changes; do not call it a usable application. |
| NEXVARIN | Infrastructure engineering project; active development; Limited | Current README states initial engine implementation/integration, control-plane foundation implemented, DB/runtime integration ongoing, and production readiness not established. Owner context confirms active engine work. | High-level purpose and active-development status may be used; keep internal engine/security/operational details excluded. |
| LINKSPAN | Integration/orchestration infrastructure; initial implementation; Limited | Current README states initial implementation/bootstrap and says product direction and provisional architecture are in a private GitBook space. | Do not expose private architecture or claim completed capabilities/legal clearance. |
| ClutchTopUp | Commercial top-up platform rebuild; Limited | Current README is title-only; owner context confirms the former implementation was dismantled and rebuild planning is underway. | Use only owner-approved high-level description. No supplier, wallet, payment, pricing or commercial mechanics. |
| LUDIVON | Gaming/technology publication; Limited | Main-branch content inventory contains 15 article files, all `draft`; the author record is also draft. Homepage renders only published entries. Latest Astro diagnostics/static build passed CI; deployment and public runtime are unverified. | Keep public AI claims to name and intended editorial scope. Do not claim published articles, active publication, audience, indexing or launch. |
| PacketStorm | Interactive system architecture/traffic simulator; Limited | Current README documents seven simulation node types, traffic profiles, chaos/observability controls and local topology persistence. Deployment and runtime performance not independently verified. | Describe as a simulator/prototype; do not claim production infrastructure or verified 60fps performance without runtime tests. |
| ALVORA | Self-hosted developer-cloud platform; early prototype implementation; Limited | Branch-aware source review establishes an early prototype beyond the previously documented planning-only stage; prototype-branch CI passed. | Public answers limited to identity, purpose, early-stage lifecycle and not-production-ready/unavailable status. Keep architecture and implementation details internal. Older planning-only README wording is stale. |
| BLACKBOX | Incident-response and engineering-operations prototype; experimental development; Limited | Main README is minimal; branch-aware review found a substantive experimental implementation and a passing Python CI matrix. Owner-approved disclosure boundary. | Keep architecture, agent, authorization, execution and operational details internal. |
| Vortyx-T-0 | Event-driven decision-runtime prototype; Limited | README on main is title-only; main-branch control-room and event/state interface evidence was previously inspected. | Describe only as a prototype; no claims about robustness, persistence or production behavior. |
| EcoTrack.js | Environmental activity-tracking web demo; Limited | Current README explicitly says activity capture exists but carbon-emissions calculation, permanent persistence and database connection are not implemented. | Preserve these limitations. |
| EcoTrack.py | Python carbon-footprint toolkit; Limited | Source contains transport, energy and diet calculation functions, an in-memory tracker and summary functions, plus tests. It also contains a separate immutable Decimal factor registry and initial factor-catalog persistence design. | Source supports a bounded implemented-tool description. Default factors are explicitly illustrative starter values; no production-approved dataset is bundled. Activity history is in-memory. Do not claim verified emissions accuracy, persistent activity storage, a production API or database-backed user histories. Keep separate from EcoTrack.js. |
| pasinux | Hobby x86 OS kernel / systems-learning project; Public, bounded | Current README describes a hosted simulator and freestanding x86 kernel with QEMU/VirtualBox execution. No independent boot/runtime test was performed in this pass. | Use hobby/kernel-learning framing; avoid production-OS claims or untested reliability statements. |
| Perpetual | Self-updating dashboard and bounded self-repair experiment; Limited | Source defines periodic refresh/rotation and bounded repair. The 20 most recent scheduled Pulse runs on main (2026-12-05 to 2026-12-15) all passed, including fetch/test/heal/build/changelog and commit/push. | Preserve experimental framing. Recent runs do not establish uninterrupted uptime, production reliability or autonomous-repair guarantees. |
| Self-Updating System | Scheduled data pipeline and bounded self-repair experiment; Limited | Current README describes scheduled data fetch, validation, snapshots, changelog automation and optional reviewed repair PRs. Current workflow health was not checked. | Inspect workflows and recent successful runs before reliability or active-operation claims. |
| Alder Grove Schools | Fictional school website demo; Public | Current README explicitly says the school is fictional, not operating, and the website is a demonstration rather than a school management system. | Preserve fictional/non-operating disclaimer; verify current demo only if linking it as live. |
| Havenwell Pharmacy Demo | Fictional pharmacy website concept; Public | Current README explicitly says it is not a verified operating pharmacy and is not a live pharmacy platform; Next.js/React/TypeScript frontend. | Preserve that it is not an operating pharmacy and offers no ordering, prescription, patient-account or clinical service. |
| CV Studio | Local-first browser CV workspace; standalone project; Public, bounded | Current README describes local CV storage, editing, templates, JSON import/export and browser print/PDF; no account or server-side CV storage. | Verify usability, print/PDF output and current deployment before describing quality or launch readiness. |
| Hello World | Educational learning resource and practice-repository template; Public | Repository README and source evidence. | Describe as learning material, not a commercial product. |
| Trading Signal Dropper | Trading-signal experiment; Limited | Repository structure and package metadata indicate an experiment; no verified performance. | No performance, profitability, reliability, live-operation or investment recommendation claims. |

## 5. Related repositories and non-project sources

| Item | Approved handling | Verification state |
|---|---|---|
| Agore-Android | Agoré component/companion unless separately reclassified | Relationship is provisional; inspect README and Android package before describing its exact role. |
| Inalpha PR #257 | External open-source contribution, not owned product | Portfolio contribution record and merged PR #257 API/patch inspected. The PR was merged 2026-11-06 and changed one contract document plus one integration test file. |
| Beyond the Page | Collaboration; excluded from initial AI answers | Collaboration record permits text-only public presentation and preserves collaborator ownership. No media ingestion. |
| Portfolio repository | Source for the portfolio, not a separate product | Do not create a duplicate product record. |
| Profile repository | Identity/profile source, not a standalone product | Do not create a duplicate product record. |

## 6. Profile and content facts

| Claim | Source evidence | AI decision |
|---|---|---|
| Programming start year | About page visibly prints 2019; owner context places start around 2018. | Omit exact year until reconciled. |
| Professional positioning | About page describes an independent builder working on products, tools, experiments and systems. | Safe high-level profile source, subject to factual field selection. |
| Technical capabilities | About page lists frontend, backend, database and infrastructure capabilities. | Use only specific capabilities corroborated by project/source evidence; do not infer seniority, years of experience or production expertise. |
| Written-first communication | About page states preference for written-first communication and says initial contact need not be by phone/video. | Publicly disclosed preference; may be used if relevant. |
| Contact details | Contact page includes direct email. | Do not put the email address in the AI corpus; link to Contact page. |
| Partner and affiliate relationships | `lib/portfolio/partners.ts` includes relationship categories, commercial disclosures and referral URLs. | Excluded from initial AI corpus under approved policy. |
| Beyond the Page story | Collaboration record identifies collaborator as story owner and grants text-only presentation. | Excluded from initial AI corpus; no screenshots, photos or story media. |
| `/character` and `/world` | Explicit scope boundary. | Exclude. |

## 7. Verification states and exit criteria

Each fact must carry one of these states:

- `verified`: current primary evidence was checked and supports the claim.
- `owner-confirmed`: the owner explicitly confirmed the fact, but no independent technical check is claimed.
- `corroborated`: multiple sources agree, but the fact is not independently verified at runtime.
- `conflicted`: sources disagree; suppress the affected claim.
- `stale`: evidence is no longer safe to use as current.
- `unverified`: evidence is insufficient.
- `historical`: valid only with an explicit date or period.

A project is not ready for visitor-facing ingestion merely because its classification was approved. Before an individual fact is enabled, it must have:

1. An exact approved field allowlist.
2. A source reference that supports the field.
3. A verification state and `verifiedAt` or `ownerConfirmedAt` timestamp.
4. A review-by date or freshness policy.
5. Explicit limitations and prohibited claims.
6. A valid visitor-facing disclosure level.
7. A test that the retrieval layer cannot return unapproved fields.

## 8. Inspected source revisions

| Repository / file | Blob SHA | Verification use |
|---|---|---|
| `JJTGG/JAYJAYTGG:lib/portfolio/projects.ts` | `2c34d5dd8883a660257fbdba1f01207249b918c9` | Eight structured portfolio records and stale status fields. |
| `JJTGG/JAYJAYTGG:app/about/page.tsx` | `701235fca870bc24015fb5bdfeecfcac671bcb40` | About-page capabilities, profile content and displayed 2019 timeline value. |
| `JJTGG/Agore:README.md` | `28ff56c53e6578f40e6db2df34612c5e38c230b9` | Pre-release/active-development wording and legal-page caveats. |
| `JJTGG/Agore` workflow run `49173477989` | Run ID `49173477989` | Regression tests, TypeScript, production build and dependency audit passed; 0 high/critical, 1 moderate, 0 low vulnerabilities. |
| `JJTGG/Agore:docs/privacy-policy.md` | `eaca00476df309c391a9108b8616d1baaa081125` | Privacy policy v0.2 explicitly draft and not approved for publication. |
| `JJTGG/Agore:app/(legal)/layout.tsx` | `0cc4ed9cd941e9065bfff02bb48bb2ef13701668` | Navigation links to legal routes; not proof that route pages exist. |
| `JJTGG/trading-tools:README.md` | `8f58773f4702e582432e19b3b25f470593afed2c` | Product scope and explicit non-execution boundaries. |
| `JJTGG/trading-tools:package.json` | `d234e12cf0e56e0b24375d489750c16a9f62d5c8` | Current package scripts and declared application dependencies. |
| `JJTGG/trading-tools:src/server/billing.js` | `ae3999dfd9f1e8b65e016dcefb90b6aa76f50496` | Source-level billing/provider integration evidence; not a public capability claim. |
| `JJTGG/Meayu:README.md` | `98f924eaef641f5ba88cbd314459b80f8cd8da1f` | V0 Foundation status and incremental build framing. |
| `JJTGG/craftmish:README.md` | `2a3471a57d5891f06f423da1b641c922558fd146` | README is title-only; source routes substantiate learning content and a CSS practice lab. |
| `JJTGG/testing-ground:README.md` | `9be88e800ba2542f6bdf757b8738e706b18a5ae6` | Stale README; contradicted by main-branch registry, Inalpha experiment records and results. |
| `JJTGG/testing-ground:app/page.tsx` | `85f686dc37b0d6603ca198ba5ae3d6a853bb7704` | Homepage reads experiment registry and results; no visible authentication gate in inspected route. |
| `JJTGG/testing-ground:app/experiments/page.tsx` | `7f7e16758ff308a05d93b99c2d4e1dc4f8d8af5a` | Experiment registry page; no visible authentication gate in inspected route. |
| `JJTGG/testing-ground:app/layout.tsx` | `bb8e703c4334011bcf15f1e0064412995544b73b` | Shared layout; no auth middleware or guard imported. |
| `JJTGG/testing-ground:core/registry.ts` | `dce55eb8dcc14b64d83073e93593498239b908c6` | Typed registry reader. |
| `JJTGG/testing-ground:experiments/registry.json` | `380d12611ab71d3da666651b56b6166941960264` | One active Inalpha experiment record. |
| `JJTGG/testing-ground:core/results/reader.ts` | `da454df5fe41577eade8a133de25b8a5b6b48de4` | Reads preserved JSON run records from the repository. |
| `JJTGG/testing-ground:.github/workflows/inalpha-sealed-holdout-evaluation.yml` | `03a795d3ba4dcd15bc56510454f952de85190c84` | Manually dispatched sealed-holdout audit workflow; not push CI. |

| `JJTGG/ALVORA` prototype-branch workflow | Workflow run `46294731931` | Go formatting, vet and test checks passed on 2026-11-29; detailed branch/path references withheld from public planning documentation. |

| `JJTGG/BLACKBOX` implementation-branch workflow | Run `43721472638` | Python 3.11–3.14 syntax/test matrix passed; detailed branch/path references withheld from public planning documentation. |
| `JJTGG/EcoTrack.js:README.md` | `6682039ca0e1427bbdc490a34b1b0636c8696a29` | Activity-capture demo; emissions calculation, permanent persistence and database integration not implemented. |
| `JJTGG/EcoTrack.js:.github/workflows/deploy.yml` | `d795a58af4279330a52859ded2e7cbe7d4b6f45b` | GitHub Pages static build and deploy workflow; latest inspected run `49268790071` passed. |
| `JJTGG/cv-generator:README.md` | `eb4d0151967ac5952b5435ae1047abb44ee6cd3a` | Local-first browser CV workspace capabilities and data boundary. |
| `JJTGG/cv-generator:package.json` | `9bb3caab2cc652f6fe23ee356a5a61b7ee928727` | Build, start and lint scripts; no automated test script declared. |
| `JJTGG/Trading-Signal-Dropper:package.json` | `50627a4746ef964d2ae9f092274ee5418a537a9c` | Test/typecheck scripts exist; no CI workflow found. |
| `JJTGG/Trading-Signal-Dropper:src/index.ts` | `459e09ff47d10bdb474a97cc11dabcec6e2a30f0` | Application entrypoint exists; not live-operation evidence. |
| `JJTGG/self-updating-system:.github/workflows/update.yml` | `2e9240d5ea6130a8ad951d624c197dd204cdc662` | Scheduled data update workflow; latest three inspected runs fail due missing `DATA_SOURCE_URL`. |
| `JJTGG/self-updating-system:.github/workflows/self-repair.yml` | `904e68c8702da4338d2da3fa343b67bff0025d1d` | Current repair workflow only creates an empty investigation branch and PR; no repair patch generation. |
| `JJTGG/self-updating-system:.github/workflows/deploy.yml` | `18d6df810dc3ef3f6100010d748ffda177c94a99` | GitHub Pages deployment workflow; latest inspected push run failed, job details unavailable. |
| `JJTGG/perpetual:.github/workflows/pulse.yml` | `db839eae4396328b93746802918180521d1315a7` | 15-minute scheduled pulse pipeline; two recent scheduled runs inspected and passed. |
| `JJTGG/perpetual:.github/workflows/ci.yml` | `51b8c5faea0d3a734603ad75036cb0222829aa29` | Push/PR verification and bounded repair/revert workflow definition. |
| `JJTGG/perpetual:scripts/pulse.sh` | `5e70e81777375e77be968b805caef388e9587640` | Fetch/test/repair/build/changelog pulse script. |
| `JJTGG/perpetual:src/app/page.tsx` | `64fd8fb4f4c28358621e48927554f225016f4ed3` | Dashboard states live feed count and 15-minute ISR revalidation; not independent uptime evidence. |
| `JJTGG/PacketStorm` workflow run `45812653657` | Run ID `45812653657` | Lint, test and build steps passed on inspected main commit. |
| `JJTGG/Vortyx-T-0` workflow run `38415082191` | Run ID `38415082191` | Test workflow passed on inspected main commit. |
| `JJTGG/auren-store:README.md` | `622943a95a10b2c566edf275ecd0bc679d56bbcb` | Storefront implementation claims; must retain fictional-demo limitation from approved portfolio record. |
| `JJTGG/auren-store:app/page.tsx` | `e944715eedfa56ef8a8b4c25806133ad45ca6e70` | Storefront homepage composes catalogue/editorial sections. |
| `JJTGG/auren-store:data/products.ts` | `7739c84eede44a380bad655f23290e4c5f4298f6` | Local product catalogue; not evidence of a real operating shop. |
| `JJTGG/fake-os:README.md` | `72c7b30e717fbfa768ddf97d98068ba51c8fbe4d` | README advertises a GitHub Pages demo; deployment not independently verified. |
| `JJTGG/fake-os:index.html` | `261935f9e03f39a9f157f8e12f0c2d915b9c6fdc` | Browser desktop app shell on main. |
| `JJTGG/fake-os:manifest.webmanifest` | `bde28fb62a2112c4622ab60a7ad54aac1c8329bc` | Installable web-app manifest. |
| `JJTGG/fake-os:sw.js` | `c511053eb8d372ec8ba013d7c75aa258cd3b810c` | Service-worker app-shell cache and offline fallback. |
| `JJTGG/cv-generator:README.md` | `eb4d0151967ac5952b5435ae1047abb44ee6cd3a` | CV Studio local-first product features and data/privacy boundaries. |
| `JJTGG/ai-arena:README.md` | `69a9913eefaaffe7a90e8a541269eccef7a6a022` | Stale BYOK-only/no-account product description. |
| `JJTGG/ai-arena:app/page.tsx` | `cc38be4563aee65e77b15cf0f6de316f1d3e8355` | Current homepage describes BYOK and Hosted entry paths. |
| `JJTGG/ai-arena:app/arena/page.tsx` | `d638a9753395d8c859b4796879a4eeae9760cee3` | BYOK multi-provider arena implementation. |
| `JJTGG/ai-arena:app/hosted/page.tsx` | `4ad105a6a6ddb681ff27b5995b2f68f136638c8c` | Hosted account/access flow. |
| `JJTGG/ai-arena:app/guide/page.tsx` | `29bda329836f2a4cbc46d0d423674f50abecf22e` | BYOK setup guide and documented provider responsibilities. |
| `JJTGG/JAYJAYTGG:lib/portfolio/contributions.ts` | `991363386d696d4bb6e20ac8af19fa04daf15da2` | Portfolio's scoped contribution summary and attribution. |
| `mirror29/inalpha#257` | `fe3a4e030ee7ea498615992462c4a6b0dc2d5849` | Merged PR metadata, exact changed files, scope and explicit non-goals. |
| `JJTGG/craftmish:src/app/page.tsx` | `fa6140f2c81a414cdc0a72dc28e4e8e5256a6d04` | Learning knowledge areas and navigation. |
| `JJTGG/craftmish:src/app/practice/page.tsx` | `f0752aec901ea2b00fdd655a8256f378dc02fc5a` | Available practice activity and limitations. |
| `JJTGG/craftmish:src/app/practice/css-card-layout/page.tsx` | `188624860130a34c1c9eb613b1236b5a718f1f3f` | Browser-based CSS lab implementation. |
| `JJTGG/testing-ground:core/registry.ts` | `dce55eb8dcc14b64d83073e93593498239b908c6` | Typed experiment registry. |
| `JJTGG/testing-ground:app/experiments/page.tsx` | `7f7e16758ff308a05d93b99c2d4e1dc4f8d8af5a` | Registry and recorded run presentation. |
| `JJTGG/testing-ground:experiments/inalpha/execution.md` | `7f0a535ce6dd902c90f0c0c7fa4a742cbac2c3cd` | Controlled execution boundary and explicit limitations. |
| `JJTGG/testing-ground:experiments/inalpha/README.md` | `e21394018c2a70ad6cd1a172f3abed8665e15ec3` | Revision-pinned statistical-correction experiment and bounded conclusion. |
| `JJTGG/BuildTrace:README.md` | `bbc342a941156df88ba5ac753491b7510c724226` | Pre-implementation status and Phase 0 validation milestone. |
| `JJTGG/NEXVARIN:README.md` | `fc82c4673691d8c9718f903b1cba36f7c344199b` | Initial engine implementation/integration status and production-readiness caveat. |
| `JJTGG/LINKSPAN:README.md` | `e5688f3f4dfda31d4bddf9db85f9d4341121f3ff` | Initial implementation/bootstrap and private architecture boundary. |
| `JJTGG/clutchtopup:README.md` | `83ced1d9d7ca443d6cf385b321838713caf7afc4` | Title-only README; no visitor-facing capability evidence. |
| `JJTGG/LUDIVON:README.md` | `e73b635e235b4dfa9520ff683f6ebd48481211bd` | Editorial purpose and publication technology; no launch proof. |
| `JJTGG/PacketStorm:README.md` | `223bb997dd5d21f044aeef585459fc1695c0519f` | Simulator features; no runtime/performance verification. |
| `JJTGG/EcoTrack.js:README.md` | `6682039ca0e1427bbdc490a34b1b0636c8696a29` | Activity capture with no emissions calculation or persistence. |
| `JJTGG/EcoTrack.py:README.md` | `73dc56349fa2dff13becadc98de7626f71561cb0` | README contains stale proposed-API language alongside newer calculation-engine and API-foundation sections. |
| `JJTGG/EcoTrack.py:ecotrack/calculations.py` | `8df5844e6fdc6afd19f0a0e63e8d77e09e868718` | Simple calculation path; default factors explicitly illustrative starter values. |
| `JJTGG/EcoTrack.py:ecotrack/tracker.py` | `28f1bab7f308794321beb671b9a51ef54486acf1` | In-memory activity tracker; no durable persistence. |
| `JJTGG/EcoTrack.py:ecotrack/reports.py` | `e9b9120655a6e9b8eee4e961bc14c49788e53de2` | Day/week/month/all aggregation logic. |
| `JJTGG/EcoTrack.py:ecotrack/factors.py` | `ebb66662360abc3f5a7c4dfcfe7c92a02712b74f` | Immutable, provenance-aware Decimal factor records and exact-match registry; only approved, redistributable factors resolve. |
| `JJTGG/EcoTrack.py:tests/test_calculations.py` | `2ff87d9d55564bddd42e79cf7b14af4224151c10` | Calculation tests included in the successful 119-test CI matrix. |
| `JJTGG/EcoTrack.py:tests/test_tracker.py` | `84dbd994511a28435c4039947c0d5067805c8575` | Tracker/summary tests included in the successful 119-test CI matrix. |
| `JJTGG/EcoTrack.py:docs/architecture/factor-catalog-persistence.md` | `12b6b7e1eb0b3184d43bc6eb2a6b4b9c53a67502` | Initial dataset/factor persistence schema; PostgreSQL runtime and approval workflow remain unverified/not implemented. |
| `JJTGG/LUDIVON:src/content.config.ts` | `ae0f5f451c316d255ee02122a449fdda628e23e6` | Article schema and explicit draft/review/published/archived states. |
| `JJTGG/LUDIVON:src/pages/index.astro` | `1567170acc6ad078fddd5bfd21e7e2b695df2e62` | Homepage only renders records with `status === published`; no published count inferred. |
| `JJTGG/LUDIVON:astro.config.mjs` | `ee84d0686021e3071b2ce8e66dc0012b8755b981` | Sitemap integration requires explicit public-indexing flag and SITE_URL. |
| `JJTGG/LUDIVON:src/content/game-guides/roblox-android-lag-crashes-and-join-problems.md` | `468e73dac74b2cc8e7567e040255ebe198661cf5` | One of 15 current article records; explicitly draft with a research-based/no-hands-on-testing disclosure. All 15 articles and the author record are draft. |
| `JJTGG/LUDIVON` workflow run `43275589700` | Run ID `43275589700` | Astro diagnostics and static website/search-index build passed; this is CI evidence, not proof of public launch or indexing. |
| `JJTGG/EcoTrack.py` workflow run `49301203301` | Run ID `49301203301` | 119 tests passed on Python 3.10–3.13; build, package metadata, installed-wheel smoke test and dependency checks passed. |
| `JJTGG/pasinux:README.md` | `aac700ec6d066a29b35ccfab70cae667cfe390cf` | Hobby kernel and hosted/freestanding implementation claims. |
| `JJTGG/perpetual:README.md` | `a4a35fa083519b1fa36b26f56cb94ac9760638ec` | Scheduled dashboard/test/self-repair design; current workflow health not checked. |
| `JJTGG/self-updating-system:README.md` | `acf7a47a213215dcb4286c692cb104dae0017c24` | Scheduled pipeline and reviewed self-repair PR design. |
| `JJTGG/alder-grove-schools:README.md` | `f9b3ddf7dc14f3be6180d6d561261d7a613f08d7` | Explicit fictional school disclaimer. |
| `JJTGG/havenwell-pharmacy-demo:README.md` | `07aff54cfa37f07de39eaa4b5e626b19c3f0fb8a` | Explicit fictional pharmacy/non-operating disclaimer. |
| `JJTGG/Vortyx-T-0:README.md` | `6767f6423ed1e57e0a59512d7f2e0ab035d84e53` | Title-only README; implementation evidence is in source. |
| `JJTGG/BLACKBOX:README.md` | `6ff20c80d09a010e37220c552f1ff2fb1aa81284` | Default-branch README remains minimal; a branch-aware review found additional non-default-branch evidence. |
| `JJTGG/ALVORA:README.md` | `8d58b6c7503a86eed6442a76d166dbd96aa65d7a` | Default-branch README remains minimal; a branch-aware review found additional non-default-branch evidence. |
| `TGG-HUB-Ecosystem/tgg-hub:README.md` | `3788292997f50e694a14b8b3218c87b127fe8412` | Ecosystem role and independent-project positioning. |
| `JJTGG/JAYJAYTGG:lib/portfolio/contributions.ts` | `991363386d696d4bb6e20ac8af19fa04daf15da2` | Inalpha PR #257 summary and exact contribution boundary. |
| `JJTGG/JAYJAYTGG:lib/portfolio/collaborations.ts` | `d530000eb52f1c6b8fb1ce8d52fdcd1dda9a4da8` | Beyond the Page attribution and text-only permissions. |

## 9. Vercel deployment metadata snapshot

Read-only Vercel project, domain and deployment records were inspected on 2026-12-15. The dates below are deployment creation times in UTC. A READY production deployment means Vercel recorded that deployment as ready; it does not prove every route or feature works. Where noted, the deployment commit was compared with the repository's current main-branch HEAD.

| Project | Latest observed READY production deployment | Deployed commit vs current main | Project-domain record | Interpretation |
|---|---|---|---|---|
| AI Arena | 2026-10-15; commit `8f2dd975137b4f46ccb25fc8f4af52b955f7096a` | Exact match | `ai-arena-red.vercel.app` verified | Supports a production deployment of the current main source. Owner separately confirms public beta access. This is not a live functional test. |
| Agoré | 2026-12-13; commit `73f399ed366ff5a91fa8e734c0dbee21a9e32b28` | Exact match | `agore.vercel.app` verified | Recent production deployment of current main; corroborates owner-confirmed public site status. README and privacy-policy caveats remain. |
| Trading Tools | READY production deployment record; commit `00b3c81ec889e236910f3d6a14e94ac2bbfecb01` | Exact match to latest inspected main commit | Configured public domain verified | READY production deployment. Direct HTTP and market-data checks not completed. |
| Craftmish | 2026-10-28; commit `343acf70b0d9745df321f7d916540847c9c4f41d` | Exact match | `craftmish.vercel.app` verified | Production deployment record exists and matches current main; app behavior not functionally tested. |
| Testing Ground | READY production deployment record; commit `520f15d753176b0029225256dd413a17db56da80` | Exact match to latest inspected main commit | Project domain configured; preview hostname withheld | READY production deployment. Intended restricted-preview enforcement remains unresolved; direct runtime tests not completed. Do not publish the preview hostname or imply protected access until remediation is tested. |
| AUREN | 2026-10-19; commit `4895a12a45880a2eb875a93f2b84c53fa91c097c` | Exact match | `auren-store-delta.vercel.app` verified | Production deployment record exists; fictional-demo disclaimer remains mandatory. |
| CV Studio | 2026-12-10; commit `25713fc26126f9eddba8007c35d924ec8c48b6a0` | Exact match | `cv-generator-dusky-ten.vercel.app` verified | Recent production deployment record matches current main; usability and output quality still require testing. |
| PacketStorm | 2026-11-26; commit `922496a0e56d78268c6b9145178f7bf5cb4a431a` | Exact match | `packetstorm-chi.vercel.app` verified | Production deployment record exists and matches current main; runtime performance not tested. |
| Meayu | 2026-10-13; commit `316255ea28150cd286158a5c8ad881d75c8ce129` | **Does not match current main** (`c60aad7f662c13c9a7d75a7ba068b353104d63c5`) | Not checked in this pass | The observed production deployment predates current main. Do not present current main capabilities as deployed. |
| ClutchTopUp | 2026-09-24; commit `6c3b50a40bf062da1d947db42fb04a99518befd4` | Exact match | Not checked in this pass | Historical production deployment record exists, but owner confirms the service is being rebuilt. Do not imply an operating current service. |
| Testing Ground and Agoré additional note | Latest non-production deployments were also present in the Vercel history. | Agoré's newest deployment overall is a READY non-production deployment from `JJTGG-patch-1`; production record remains the 2026-12-13 main deployment. | — | Do not mistake the newest deployment overall for the latest production deployment. |

**Interpretation rules:**

- A Vercel domain marked verified means the domain is configured and verified for that project; it is not an HTTP uptime check.
- A READY production deployment is deployment evidence, not a feature-level test.
- A deployment that matches current main supports source/deployment alignment at the inspected commit.
- A deployment behind current main must not be used as proof that current source behavior is deployed.
- Vercel's `live` project metadata field was not treated as public availability; it is not a substitute for the deployment/domain records or owner confirmation.
- The direct browser retrieval failure is a limitation of the verification channel, not evidence that the websites are offline.

## 10. Next verification sequence

1. Resolve the remaining portfolio-record conflicts and stale labels identified in Section 3.1. Testing Ground and Craftmish README conflicts are resolved by current source evidence; their README files remain stale.
2. Testing Ground source and deployment metadata are reconciled; direct runtime access and owner resolution of the access-classification conflict remain outstanding. Craftmish source implementation supports its bounded description.
3. EcoTrack.py's 119-test Python 3.10–3.13 CI matrix and package smoke test are now verified. Remaining work is scientific/factor-source validation and PostgreSQL runtime integration; preserve the illustrative-factor and in-memory limitations.
4. LUDIVON's main branch currently contains 15 article files, all draft, plus a draft author record; none is currently marked published. Its Astro diagnostics/static build passed CI. Verify public runtime and indexing before any publication or launch claim.
5. Verify public URLs through a browser/runtime check from a supported environment; the web retrieval attempt in this pass could not access the project hosts and is not evidence that they are offline.
6. Inalpha PR #257 merge state and exact contribution scope verified; preserve the narrow documentation/test attribution and do not claim runtime or statistical implementation.
7. Inspect the current repository/branch evidence for the remaining approved project candidates, prioritizing projects with implementation claims.
8. Populate the structured knowledge manifest only from facts that pass the evidence and disclosure gates.

---

**Current result:** project and disclosure approval is complete; source reconciliation has identified material stale and conflicting portfolio claims; no record should be ingested as a verified current fact until its individual evidence gate is met. No application implementation, public-content edit, credential, infrastructure or deployment change was made.
