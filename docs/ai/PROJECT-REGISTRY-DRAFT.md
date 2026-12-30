# JAYJAYTGG AI Project Registry — Discovery Draft

**Version:** 2.8  
**Status:** Consolidated project classifications and disclosure boundaries owner-approved; source conflicts and deployment metadata recorded; candidate public knowledge records and field allowlists drafted  
**Date:** 2026-12-15  
**Repository:** `JJTGG/JAYJAYTGG`  
**Branch:** `JJTGG-patch-1`

## 1. Purpose and governing policy

This document is the discovery-stage inventory for the Portfolio Intelligence knowledge architecture. The [Consolidated Owner Review Package](./OWNER-REVIEW-PACKAGE.md) records full owner approval. The [Factual Verification Register](./FACTUAL-VERIFICATION-REGISTER.md) tracks source conflicts and evidence gates; the [Knowledge Manifest Design](./KNOWLEDGE-MANIFEST-DESIGN.md) defines field-level retrieval controls; the [Public Knowledge Records Draft](./PUBLIC-KNOWLEDGE-RECORDS-DRAFT.md) maps approved candidate fields.

The owner approved complete project coverage: every project must have a registry record, regardless of whether it is featured, paused, unavailable, experimental, in development, private or internal.

Registry inclusion is not public-disclosure permission. The visitor-facing model may retrieve only explicitly approved fields. Private and internal records must remain inaccessible to public answer generation. Repository visibility alone does not establish permission to ingest every file, issue, commit, secret, or discussion.

The owner approved the classifications and disclosure boundaries in the Consolidated Owner Review Package on 2026-12-15. This approval does not certify every technical description or current status; factual verification and freshness checks remain mandatory before visitor-facing use. Repository descriptions are treated as discovery evidence; current deployment, functionality and owner disclosure decisions remain subject to verification. Discovery checks must inspect relevant branches, tags and commit history, not only the default branch. A missing implementation or README on `main` is not proof that a repository is empty or inactive.

## 2. Existing curated portfolio catalogue

These eight records already exist in `lib/portfolio/projects.ts`. Their existing descriptions, capabilities and limitations are not re-approved by this discovery document. Their current status must be checked before use in current-status answers.

| Project | Existing lifecycle | Existing availability | Discovery note |
|---|---|---|---|
| Agoré | Beta | Public | Existing record says 18+ social platform; privacy-policy and current capability verification remain open. |
| AI Arena | Beta | Public | Owner confirms the public beta is accessible. Current repository source contains BYOK and Hosted paths; README is stale and describes the older BYOK-only phase. Do not assert detailed live capabilities without runtime verification. |
| Trading Tools | Beta | Public | Active development continues. README describes a trading decision-support workspace. READY production deployment matches latest inspected main commit. Source inspection identifies Twelve Data integration for quote, symbol-search, time-series and currency-conversion routes, but live behavior and data freshness remain unverified; quote responses expose no as-of timestamp. Public AI disclosure remains limited to name and high-level purpose. |
| Meayu | In development | Public | Public marketing/product foundation exists. Current main README describes V0 Foundation. Latest observed READY production deployment predates current main; do not present current source capabilities as deployed. Private architecture and planning material are not public AI sources. |
| Craftmish | In development | Public | Main-branch source supports learning content, roadmaps, skills and a browser-based CSS practice lab; README is stale, runtime not independently checked. |
| Testing Ground | In development | Restricted preview (owner-confirmed policy; enforcement unresolved) | Source review supports a controlled experimentation environment with preserved experiment evidence. READY production deployment matches main. Vercel metadata shows SSO excludes the attached `testing-ground-gilt.vercel.app` project domain, while password and trusted-IP restrictions are disabled; this appears to leave the intended restricted-preview policy unenforced on that domain. Inspected root layout and public pages show no authentication gate; root middleware/proxy files are absent. Direct HTTP testing remains outstanding, so this is a likely rather than conclusively proven enforcement gap. Do not publish access claims or preview links; remediation requires authorization. |
| AUREN | Experiment | Public | Fictional storefront demo; not a functioning commerce backend. |
| Fake OS | Experiment | Unavailable | Browser desktop simulation; deployment is unverified. Do not describe it as a real operating system. |

## 3. Additional public project candidates

These repositories were discovered under the JJTGG account or TGG HUB organization and were not all represented in the existing eight-project catalogue. Each is retained as a candidate registry entry. Public repository visibility permits linking to the repository, but does not automatically approve all claims or content for AI answers.

| Project / candidate | Repository evidence | Provisional classification | Public-answer state |
|---|---|---|---|
| TGG HUB | `TGG-HUB-Ecosystem/tgg-hub` | Independent product ecosystem / umbrella layer | Owner-approved identity and positioning. READY Vercel production deployment matches current main and `tgg-hub.vercel.app` is verified; direct runtime not tested. README supports the ecosystem-layer role, but its project-status section still labels Trading Tools, AI Arena and ClutchTopUp “Coming Soon”; do not repeat those stale labels. |
| ALVORA | `JJTGG/ALVORA` | Self-hosted developer-cloud infrastructure platform | Branch-aware evidence establishes an early prototype stage beyond the previous planning-only description; no public deployment or production readiness verified. Limited visitor disclosure remains identity, high-level purpose, early stage and availability only; implementation and architecture details remain internal. |
| BuildTrace | `JJTGG/BuildTrace` | Open-source project-memory and continuity platform | Product remains pre-implementation. Branch-aware `validation/phase-0-workspace-spike` contains a web/API/mobile workspace validation prototype; branch-head CI passed builds, domain tests and Android emulator/iOS Simulator smoke checks. This is not a usable product. Public summary remains limited to purpose and lifecycle. |
| NEXVARIN | `JJTGG/NEXVARIN` | Infrastructure engineering project | Active development per README; production readiness explicitly not established. |
| LINKSPAN | `JJTGG/LINKSPAN` | Integration and orchestration infrastructure | Initial implementation-bootstrap phase per README. Product direction and provisional architecture must not be overstated as completed functionality. |
| ClutchTopUp | `JJTGG/clutchtopup` | Commercial top-up platform rebuild | README is insufficient. Use only a minimal owner-approved identity/status record until a public-safe description is approved. |
| LUDIVON | `JJTGG/LUDIVON` | Independent gaming and technology publication | Main currently contains 15 article records and one author record; all are draft. The Astro diagnostics/static build workflow passed, but no published articles, deployment/runtime or indexing are verified. Keep visitor-facing claims to name and intended editorial scope. |
| PacketStorm | `JJTGG/PacketStorm` | Interactive system architecture and traffic simulator | README describes a simulator and its features; deployment and current feature state require verification. |
| BLACKBOX | `JJTGG/BLACKBOX` | Incident-response and engineering-operations prototype | Owner-approved limited disclosure: purpose, prototype classification, experimental-development stage and not-production-ready availability only. Internal architecture, agent implementation, authorization design, execution mechanisms and operational details remain internal. |
| Vortyx-T-0 | `JJTGG/Vortyx-T-0` | Event-driven decision-runtime prototype | `main` contains a Next.js control-room interface that submits events, retrieves state and displays runtime decisions (`SPEAK`, `WAIT`, `SILENCE`). README is title-only; broader architecture, actual decision logic, persistence guarantees and deployment state need verification. |
| EcoTrack.js | `JJTGG/EcoTrack.js` | Environmental activity-tracking web demo | Latest main-commit GitHub Pages static build and deployment workflow passed; README still states emissions calculation and durable persistence are not implemented. Direct runtime behavior is unverified. |
| EcoTrack.py | `JJTGG/EcoTrack.py` | Python carbon-footprint toolkit | Source contains transport/energy/diet calculations, an in-memory activity tracker and summaries, plus a separate provenance-aware Decimal factor registry and initial factor-catalog persistence design. Default simple-path factors are illustrative, no production-approved factor dataset is bundled, and durable activity persistence is not implemented. Keep separate from EcoTrack.js. |
| pasinux | `JJTGG/pasinux` | Hobby x86 operating-system kernel | README describes hosted and freestanding kernel implementations, including boot, scheduling, networking and filesystem work. No independent boot/runtime test or successful CI run was verified in this pass; keep claims at hobby/learning level. |
| Perpetual | `JJTGG/perpetual` | Self-updating data dashboard and bounded self-repair experiment | Source defines periodic refresh/rotation and bounded repair. The 20 most recent scheduled Pulse runs on main (2026-12-05 to 2026-12-15) passed. This does not establish uninterrupted uptime or reliable autonomous repair. Limited disclosure only. |
| Self-Updating System | `JJTGG/self-updating-system` | Scheduled data pipeline and bounded self-repair experiment | Three latest inspected scheduled runs failed because `DATA_SOURCE_URL` was missing; tests were skipped. Current self-repair workflow creates an empty investigation PR, not a generated repair. Experimental and not verified as operating. |
| Alder Grove Schools | `JJTGG/alder-grove-schools` | Fictional school website demonstration | README explicitly says it is fictional and not an operating school. Preserve this disclaimer in every public answer. |
| Havenwell Pharmacy Demo | `JJTGG/havenwell-pharmacy-demo` | Fictional community-pharmacy website concept | Substantive Next.js/React/TypeScript multi-page frontend with responsive navigation and educational-content structure. README explicitly says it is not an operating pharmacy and has no medicine ordering, prescription handling, patient accounts or clinical services. Preserve the fictional/demo disclaimer and do not provide medical-service claims. |
| CV Studio | `JJTGG/cv-generator` | Browser-based CV creation and document workspace | Owner-confirmed standalone project. README/product documentation describes local-first editing, multiple documents, templates, JSON import/export and browser print/PDF. Latest main-commit build workflow passed and Vercel deployment metadata matches main; usability, accessibility and print-output quality remain unverified. No account or server-side CV storage is described. |

### 3.1 Related repositories and project components

| Repository | Provisional relationship | Handling |
|---|---|---|
| `JJTGG/Agore-Android` | Android WebView companion for Agoré, with OAuth callback and notification integration | A GitHub Actions debug APK build passed; no physical-device or store-release verification. Keep as a component/evidence source under Agoré, not a separate product. |
| `JJTGG/inalpha` | Repository associated with an external open-source contribution | Do not describe as an owned project. Keep the contribution record scoped to the merged PR. |
| `JJTGG/JAYJAYTGG` | This portfolio repository | Treat as the source of the portfolio itself, not automatically as a separate portfolio project. |
| `JJTGG/JJTGG` | Profile/repository identity | Not classified as a standalone product. |

## 4. Repository classification: projects, experiments and non-project artifacts

The owner approved retaining meaningful experiments, prototypes and learning projects in the registry, provided they are classified accurately and are not presented as finished products. The registry covers every meaningful project; it does not automatically promote every repository into a product record.

A repository is evidence and a container, not itself proof of a standalone product. Classify the work by purpose, implementation substance, ownership, relationship to other work and current state. Inspect default and non-default branches, tags and relevant commit history before concluding that implementation is absent. A repository with meaningful implementation outside `main` remains eligible for project classification. Where evidence is insufficient, retain an unresolved discovery entry rather than inventing a description.

### 4.1 First-pass classifications from the unresolved repository review

| Repository | Evidence reviewed | Provisional classification | AI registry treatment |
|---|---|---|---|
| `JJTGG/ALVORA` | Branch-aware source review confirms an early prototype beyond the previous planning-only description; prototype-branch CI passed. | Self-hosted developer-cloud infrastructure platform; early prototype stage | `limited` disclosure: identity, high-level purpose, early-stage lifecycle and no verified public service availability. Keep architecture and implementation details internal. Not production-ready. |
| `JJTGG/trading-signal-dropper` | README is title-only; package metadata describes an autonomous, rule-based trading-signal system; source, scripts and tests directories exist. | Trading-signal experiment/prototype candidate | Retain as an experiment candidate. Do not claim trading performance, profitability, reliability or live operation; do not present outputs as financial advice. Implementation and current state require review. |
| `JJTGG/freshclone` | Default branch contains a license file; two extractor-named branches exist, but the inspected branch paths did not expose a README or conventional project manifest. | Unresolved branch-only repository candidate | Do not call it empty based on `main`; however, branch names alone do not establish meaningful implementation. Keep out of project records pending deeper source evidence. |
| `JJTGG/Hello-World` | Seven beginner guides and matching exercises; static learning site tracks completion in browser localStorage without accounts or server-side progress. | Educational project / learning resource | Retain as an educational project, not a commercial product or account-based learning platform. Public runtime/deployment not independently checked. |
| `JJTGG/cv-generator` | Substantive README, product requirements and architecture docs describe CV Studio, a local-first browser CV workspace. | Owner-confirmed standalone project | Confirmed by the owner as a standalone project. Keep capability claims bounded by documented implementation and outstanding usability/print/launch verification. |

### 4.2 Classification rules

- **Product:** a coherent user-facing solution with a defined purpose and meaningful implementation. Product status does not imply production readiness or commercial operation.
- **Prototype / experiment:** a meaningful but incomplete implementation or technical exploration. Preserve it as such; do not inflate it into a finished product.
- **Educational project / learning resource:** intentionally teaches or demonstrates a skill or workflow. Describe its learning purpose, not commercial-product maturity.
- **Component / related repository:** belongs under a parent project unless there is evidence it has an independent user, purpose and lifecycle.
- **Collaboration / external contribution:** preserve attribution and exact ownership boundaries; do not claim another person's work as an owned product.
- **Repository-only artifact:** empty, title-only or otherwise lacking meaningful project evidence. Keep it in repository discovery notes, but do not manufacture a project record or public capability summary.
- **Unresolved candidate:** evidence exists but is insufficient for a responsible classification. Keep the uncertainty explicit and restrict public AI answers to verified identity/link information, if approved.

CV Studio's standalone-project classification is owner-confirmed. ALVORA's high-level identity, purpose and `limited` disclosure boundary are owner-approved; lifecycle is corrected to early prototype from branch evidence, with no public deployment verified. BLACKBOX's high-level purpose, prototype classification, experimental-development stage, not-production-ready status and `limited` disclosure boundary are also owner-approved. Their detailed technical material remains internal. The consolidated package's remaining classifications, disclosure levels, lifecycle descriptions and availability boundaries are owner-approved; their underlying technical and current-status claims still require evidence-based verification before visitor-facing use.

## 5. Repository exclusion and inactivity filter

The owner authorized excluding Super Coin Viewer, Prospect Scout and FunWorld, along with other repositories that show no meaningful activity or development within the two-year review window ending 2026-12-15. These exclusions are not project records and must not be promoted into visitor-facing knowledge. The filter is based on meaningful work, not merely commit noise, repository creation date, branch names or default-branch appearance. Older work with continuing significance may still be retained when justified.

The repository audit may preserve minimal exclusion decisions for traceability, but the public-facing project registry should contain only meaningful projects and approved records.

## 6. Private and internal project records

Private repositories and internal projects must also be represented in the complete registry. Their names, descriptions, source contents, architecture, credentials, operational details and planning records must not be copied into this public repository or visitor-facing corpus merely to satisfy registry completeness.

A separate restricted registry source is required for private/internal records. Public retrieval must be deny-by-default and must not be able to query that restricted source. No private repository content has been ingested by this discovery pass.

## 7. Required fields for each eventual registry record

Each project record must contain:

- Stable project ID and canonical name.
- Aliases and related repository/component identifiers.
- Project type and concise owner-approved purpose.
- Relationship/ownership classification (owned product, ecosystem project, collaboration, external contribution, demo, experiment, component or other).
- Lifecycle and current availability as separate fields.
- Public portfolio publication status.
- Disclosure level: `public`, `limited`, or `internal`.
- Field-level public allowlist.
- Approved public description and prohibited claims.
- Public evidence URLs and source references.
- Verification timestamp and review-by/freshness policy.
- Current-status confidence: verified, owner-reported, repository-described, stale or unknown.
- Explicit exclusions and attribution requirements.

## 8. Initial disclosure defaults

These are conservative defaults for review, not final owner approvals:

- Existing curated public catalogue entries: public fields may be considered, but status and factual claims still require current verification.
- Public repositories with substantive READMEs: repository identity and README-level summary may be considered public candidates; implementation claims require evidence and freshness checks.
- Public repositories with minimal or missing documentation: identity/link only until owner review.
- Collaboration and external contributions: preserve ownership, attribution and exact scope.
- Private/internal repositories: internal registry only; no visitor-facing retrieval.
- Third-party partner relationships: separate commercial disclosure class; do not use as recommendations or general product endorsements.
- The `/character` route remains excluded from this AI work.
- The `/world` experience remains separate unless explicitly approved.

## 9. Known consistency warnings

1. AI Arena is publicly accessible in beta, per the owner's correction on 2026-12-15. The previous audit's Unavailable conclusion was incorrect. Verify the live beta and BYOK/model capability details before expanding claims.
2. The TGG HUB README labels Trading Tools, AI Arena and ClutchTopUp as “Coming Soon”; these labels are stale relative to later project states. Do not repeat them as current.
3. The current portfolio catalogue is a curated subset, not a complete project inventory.
4. Repository names and README text do not prove ownership of all underlying creative work, current deployment availability, production readiness, user adoption, or completed capabilities.
5. EcoTrack.js and EcoTrack.py remain separate records. Their current source implementations and intended relationship have not been established as one product family; do not merge their claims.
6. The activity feed is not a complete development history.
7. The public registry must not contain private repository names or internal planning details.

## 10. Next review sequence

1. Owner reviews the remaining provisional classifications and confirms or corrects project identity, ownership and public descriptions.
2. Owner confirms lifecycle, current availability and disclosure level for each record.
3. A separate restricted registry is established for private/internal records without exposing their details in this public repository.
4. The AI knowledge manifest is generated from approved records with explicit field allowlists and freshness checks.
5. Retrieval is implemented only after the registry and disclosure controls pass review.

---

**Discovery result:** existing eight-project catalogue confirmed; additional public candidates and related repositories identified through branch-aware review; ALVORA and BLACKBOX limited public descriptions approved by owner; Vortyx-T-0 retained based on non-default-branch documentation or verified implementation evidence; Havenwell Pharmacy Demo added as a fictional website concept with explicit service limitations; Super Coin Viewer, Prospect Scout and FunWorld excluded at owner direction; CV Studio confirmed by owner as a standalone project; private/internal sources kept out of this public document; owner approval of the consolidated classification and disclosure package is complete; factual and current-status verification remains pending.

**Implementation state:** No portfolio application code, AI integration, credentials, database or deployment settings were changed.
