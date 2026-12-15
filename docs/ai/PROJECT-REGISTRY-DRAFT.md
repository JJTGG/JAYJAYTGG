# JAYJAYTGG AI Project Registry — Discovery Draft

**Version:** 0.1  
**Status:** Repository discovery completed; owner classification pending  
**Date:** 2026-12-15  
**Repository:** `JJTGG/JAYJAYTGG`  
**Branch:** `JJTGG-patch-1`

## 1. Purpose and governing policy

This document is the discovery-stage inventory for the Portfolio Intelligence knowledge architecture.

The owner approved complete project coverage: every project must have a registry record, regardless of whether it is featured, paused, unavailable, experimental, in development, private or internal.

Registry inclusion is not public-disclosure permission. The visitor-facing model may retrieve only explicitly approved fields. Private and internal records must remain inaccessible to public answer generation. Repository visibility alone does not establish permission to ingest every file, issue, commit, secret, or discussion.

This is a draft inventory, not an approval of every description or status below. Repository descriptions are treated as discovery evidence; current deployment, functionality and owner disclosure decisions remain subject to verification.

## 2. Existing curated portfolio catalogue

These eight records already exist in `lib/portfolio/projects.ts`. Their existing descriptions, capabilities and limitations are not re-approved by this discovery document. Their current status must be checked before use in current-status answers.

| Project | Existing lifecycle | Existing availability | Discovery note |
|---|---|---|---|
| Agoré | Beta | Public | Existing record says 18+ social platform; privacy-policy and current capability verification remain open. |
| AI Arena | Beta | Public | Existing BYOK description conflicts with the more recent owner-confirmed unavailable status. Retain the record; do not repeat the old availability label as current. |
| Trading Tools | Beta | Public | Existing decision-support tools description; verify current functionality and external data limitations. |
| Meayu | In development | Public | Public marketing/product foundation exists. Private architecture and planning material are not public AI sources. |
| Craftmish | In development | Public | Existing record describes public learning content and a CSS practice activity; verify current routes and features. |
| Testing Ground | In development | Preview | Access-restricted. Do not imply general public access or completed benchmark capabilities. |
| AUREN | Experiment | Public | Fictional storefront demo; not a functioning commerce backend. |
| Fake OS | Experiment | Unavailable | Browser desktop simulation; deployment is unverified. Do not describe it as a real operating system. |

## 3. Additional public project candidates

These repositories were discovered under the JJTGG account or TGG HUB organization and were not all represented in the existing eight-project catalogue. Each is retained as a candidate registry entry. Public repository visibility permits linking to the repository, but does not automatically approve all claims or content for AI answers.

| Project / candidate | Repository evidence | Provisional classification | Public-answer state |
|---|---|---|---|
| TGG HUB | `TGG-HUB-Ecosystem/tgg-hub` | Independent product ecosystem / umbrella layer | Candidate. Existing README is a foundational overview and may be stale; owner verification required. |
| BuildTrace | `JJTGG/BuildTrace` | Open-source project-memory and continuity platform | Pre-implementation per README; not a usable application. Public summary candidate after owner review. |
| NEXVARIN | `JJTGG/NEXVARIN` | Infrastructure engineering project | Active development per README; production readiness explicitly not established. |
| LINKSPAN | `JJTGG/LINKSPAN` | Integration and orchestration infrastructure | Initial implementation-bootstrap phase per README. Product direction and provisional architecture must not be overstated as completed functionality. |
| ClutchTopUp | `JJTGG/clutchtopup` | Commercial top-up platform rebuild | README is insufficient. Use only a minimal owner-approved identity/status record until a public-safe description is approved. |
| LUDIVON | `JJTGG/LUDIVON` | Independent gaming and technology publication | Public repository describes Android gaming and game guides. Launch/indexing status requires verification. |
| PacketStorm | `JJTGG/PacketStorm` | Interactive system architecture and traffic simulator | README describes a simulator and its features; deployment and current feature state require verification. |
| BLACKBOX | `JJTGG/BLACKBOX` | Autonomous incident-response and engineering-operations platform concept | README currently provides only a title-level description. Do not infer implementation or capability claims. |
| EcoTrack.js | `JJTGG/EcoTrack.js` | Environmental activity-tracking web demo | README says activity capture is implemented, but emissions calculation and persistence are not. |
| EcoTrack.py | `JJTGG/EcoTrack.py` | Python carbon-footprint tracking tool | Separate repository and materially different implementation from EcoTrack.js. Confirm whether these are one product family or separate projects. |
| pasinux | `JJTGG/pasinux` | Hobby x86 operating-system kernel | README describes a hosted simulator and freestanding kernel with boot, scheduling, networking and filesystem work. Verify current state before making present-tense claims. |
| Perpetual | `JJTGG/perpetual` | Self-updating data dashboard and bounded self-repair experiment | README describes automated data refresh, testing and bounded repair. Verify live deployment and current automation before claims. |
| Self-Updating System | `JJTGG/self-updating-system` | Scheduled data pipeline and bounded self-repair experiment | README describes scheduled ingestion, validation, snapshots, CI and reviewed repair PRs. Verify current workflow state. |
| Alder Grove Schools | `JJTGG/alder-grove-schools` | Fictional school website demonstration | README explicitly says it is fictional and not an operating school. Preserve this disclaimer in every public answer. |
| FunWorld Ecosystem | `JJTGG/FunWorld-Ecosystem` | Web3 ecosystem concept / repository | README describes DEX aggregation, games, launchpad and staking direction. Current activity and whether this remains an active project are unverified. |

### 3.1 Related repositories and project components

| Repository | Provisional relationship | Handling |
|---|---|---|
| `JJTGG/Agore-Android` | Android client or companion implementation associated with Agoré | Keep as a component/evidence source under Agoré unless owner identifies it as a separate product. |
| `JJTGG/beyond-the-page` | Collaboration repository | Preserve the existing collaboration record and attribution. Story ownership remains with the collaborator; public presentation is text-only. |
| `JJTGG/inalpha` | Repository associated with an external open-source contribution | Do not describe as an owned project. Keep the contribution record scoped to the merged PR. |
| `JJTGG/JAYJAYTGG` | This portfolio repository | Treat as the source of the portfolio itself, not automatically as a separate portfolio project. |
| `JJTGG/JJTGG` | Profile/repository identity | Not classified as a standalone product. |

## 4. Public repositories requiring owner classification

The following public repositories were discovered, but their available README material was insufficient to determine whether each is a standalone project, prototype, template, learning exercise, component, or abandoned experiment:

- `JJTGG/Vortyx-T-0`
- `JJTGG/ALVORA`
- `JJTGG/trading-signal-dropper`
- `JJTGG/Super-coin-viewer`
- `JJTGG/cv-generator`
- `JJTGG/freshclone`
- `JJTGG/prospect-scout`
- `JJTGG/Hello-World`
- `JJTGG/bhigfhavee-portfolio`

These are not discarded. They remain unresolved discovery records until their project identity, relationship to other work and disclosure level are classified. Empty repositories are not treated as implemented products.

## 5. Private and internal project records

Private repositories and internal projects must also be represented in the complete registry. Their names, descriptions, source contents, architecture, credentials, operational details and planning records must not be copied into this public repository or visitor-facing corpus merely to satisfy registry completeness.

A separate restricted registry source is required for private/internal records. Public retrieval must be deny-by-default and must not be able to query that restricted source. No private repository content has been ingested by this discovery pass.

## 6. Required fields for each eventual registry record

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

## 7. Initial disclosure defaults

These are conservative defaults for review, not final owner approvals:

- Existing curated public catalogue entries: public fields may be considered, but status and factual claims still require current verification.
- Public repositories with substantive READMEs: repository identity and README-level summary may be considered public candidates; implementation claims require evidence and freshness checks.
- Public repositories with minimal or missing documentation: identity/link only until owner review.
- Collaboration and external contributions: preserve ownership, attribution and exact scope.
- Private/internal repositories: internal registry only; no visitor-facing retrieval.
- Third-party partner relationships: separate commercial disclosure class; do not use as recommendations or general product endorsements.
- The `/character` route remains excluded from this AI work.
- The `/world` experience remains separate unless explicitly approved.

## 8. Known consistency warnings

1. AI Arena's existing portfolio record says Public BYOK, while the more recent owner-confirmed status is unavailable. The registry must preserve both as dated facts and use the newer status for current answers.
2. The TGG HUB README describes ClutchTopUp as “Coming Soon”; this is stale relative to the later rebuild direction. Do not repeat it as current.
3. The current portfolio catalogue is a curated subset, not a complete project inventory.
4. Repository names and README text do not prove ownership of all underlying creative work, current deployment availability, production readiness, user adoption, or completed capabilities.
5. EcoTrack.js and EcoTrack.py have materially different README scopes; do not merge their claims until the relationship is confirmed.
6. The activity feed is not a complete development history.
7. The public registry must not contain private repository names or internal planning details.

## 9. Next review sequence

1. Owner classifies the additional public project candidates and unresolved public repositories.
2. Owner confirms the canonical public description, lifecycle and disclosure level for each.
3. A separate restricted registry is established for private/internal records without exposing their details in this public repository.
4. The AI knowledge manifest is generated from approved records with explicit field allowlists and freshness checks.
5. Retrieval is implemented only after the registry and disclosure controls pass review.

---

**Discovery result:** existing eight-project catalogue confirmed; additional public candidates and related repositories identified; private/internal sources kept out of this public document; owner classification and current-status verification remain pending.

**Implementation state:** No portfolio application code, AI integration, credentials, database or deployment settings were changed.
