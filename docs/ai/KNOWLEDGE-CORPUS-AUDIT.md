# JAYJAYTGG AI Knowledge Corpus Audit

**Document:** AI Knowledge Corpus Audit  
**Version:** 3.8  
**Status:** Owner approval, repository discovery and source reconciliation complete; 30-record public/limited corpus subset implemented with field-level disclosure and source validation; Testing Ground excluded pending access remediation; Gemini integration code implemented on `JJTGG-patch-1`; credentials and live provider verification pending
**Repository:** `JJTGG/JAYJAYTGG`  
**Branch:** `JJTGG-patch-1`  
**Audit date:** 2026-12-15  
**Related specification:** `docs/ai/AI-INTEGRATION-MASTER-SPECIFICATION.md`

## 1. Purpose

**Project registry:** [Project Registry Draft](./PROJECT-REGISTRY-DRAFT.md) records the expanded public-repository discovery inventory, provisional classifications, disclosure defaults and private/internal source boundary. The [Consolidated Owner Review Package](./OWNER-REVIEW-PACKAGE.md) records the owner's approval of the proposed classifications, disclosure boundaries, exclusions and content decisions on 2026-12-15. The [Factual Verification Register](./FACTUAL-VERIFICATION-REGISTER.md) reconciles source conflicts and records inspected source revisions; the [Knowledge Manifest Design](./KNOWLEDGE-MANIFEST-DESIGN.md) defines the field-level retrieval contract; the [Public Knowledge Records Draft](./PUBLIC-KNOWLEDGE-RECORDS-DRAFT.md) converts approved boundaries into candidate field allowlists.

This audit identifies existing portfolio content sources that could support the first Gemini-powered Portfolio Intelligence capability. It distinguishes technically available content from content that is actually approved, current, and safe to provide to an AI model.

**Important:** public visibility does not automatically mean every field should be placed in the model context. This audit does not authorize private-source ingestion, visitor-data retention, new infrastructure, or application changes.

## 2. Existing content architecture

### 2.1 Structured portfolio records

Primary sources:
- `lib/portfolio/projects.ts`
- `lib/portfolio/types.ts`
- `lib/portfolio/index.ts`
- `lib/portfolio/contributions.ts`
- `lib/portfolio/collaborations.ts`
- `lib/portfolio/partners.ts`

The project schema already models:
- Stable slug and project name.
- Description and short description.
- Category and lifecycle.
- Availability and publication level.
- Status label.
- Website and repository URLs.
- Technologies, capabilities and limitations.
- Evidence links.
- TGG HUB ecosystem association.

The `publicProjectRecords` export excludes records marked `Archive / Private`, `Private`, or `Internal`. The legacy adapter in `lib/projects.ts` drops several fields, including technology lists, limitations, availability and evidence. It must not be the primary AI knowledge source.

**Recommendation:** derive AI project knowledge from typed portfolio records and a complete owner-maintained project registry, using an explicit field allowlist, disclosure classification and per-record verification manifest. Every project belongs in the knowledge architecture; project status or absence from the current portfolio catalogue is not a reason to omit its record. Do not serialize every field automatically.

### 2.2 Public routes and supporting sources

| Source | Content | AI corpus decision |
|---|---|---|
| `app/page.tsx` | Public portfolio positioning and featured project links | Candidate; verify claims and derive short profile summary |
| `app/about/page.tsx` | Journey, capabilities and working principles | Candidate; timeline and skill claims need owner verification |
| `lib/portfolio/projects.ts` | Eight structured project records | Candidate source; per-project verification required |
| `lib/portfolio/contributions.ts` | Inalpha PR contribution with scope and exclusions | Strong candidate; verify PR evidence and preserve scope boundaries |
| `lib/portfolio/collaborations.ts` | Beyond the Page collaboration and attribution | Candidate; preserve owner attribution and text-only permission |
| `lib/portfolio/partners.ts` | Partner, affiliate and referral relationships | Exclude from initial general project Q&A; if later included, require neutral language and mandatory commercial disclosures |
| `app/activity/page.tsx` | Contribution calendar and limited recent public events | Do not treat as complete history or authoritative milestone archive |
| `app/contact/page.tsx` | Contact instructions and hardcoded email address | Do not put email address in model context; direct visitors to the Contact page |
| `app/tgg-hub/page.tsx` | Selected TGG HUB ecosystem projects | Candidate only for claims visible on that page; not a complete ecosystem catalogue |
| `/character` | Explicitly excluded route | Never ingest or modify |
| `/world` | Separate world experience | Exclude from this AI corpus unless separately approved |

## 3. Current project catalogue inventory

The current `projectRecords` array contains eight records. These are portfolio catalogue entries, not a complete inventory of every public repository or every project the owner has worked on.

| Project | Recorded lifecycle | Recorded availability | Current AI ingestion decision |
|---|---|---|---|
| Agoré | Beta | Public | Hold for owner verification of current status, privacy-policy state and current capabilities |
| AI Arena | Beta | Public | Owner confirms the public beta is accessible; exact beta designation and detailed BYOK/model behavior require live verification |
| Trading Tools | Active development | Public | READY production deployment matches latest inspected main commit. Individual features and market-data freshness remain unverified. Public AI disclosure remains name and high-level purpose only. |
| Meayu | In development | Public | Hold for current implementation status and disclosure scope; do not ingest private architecture/planning material |
| Craftmish | In development | Public | Source supports learning content, roadmaps, skills and a browser-based CSS practice lab; runtime availability still requires verification |
| Testing Ground | In development | Restricted preview (owner-confirmed policy; enforcement unresolved) | Source review supports a controlled experimentation environment with preserved experiment evidence. READY production deployment matches main; available evidence does not establish enforcement of the approved restricted-preview policy. Do not claim the deployment is protected or share a preview link until remediation and direct tests are complete. |
| AUREN | Experiment | Public | Candidate after confirming the illustrative catalogue and non-commerce limitations remain accurate |
| Fake OS | Experiment | Unavailable | Do not describe as currently live; repository-only historical/experimental description may be considered after owner review |

All projects are to be represented in the AI knowledge architecture. Inclusion does not grant unrestricted public disclosure: each record must carry an explicit disclosure level and permitted fields. Public-facing answers may use only approved public or limited-disclosure material. Internal material remains inaccessible to the visitor-facing model. A public project record can be stale even when it is structurally valid.

### 3.1 Catalogue gaps requiring an owner decision

The current catalogue does not include several public or active project/repository names known elsewhere in the owner's work:
- BuildTrace
- NEXVARIN
- LINKSPAN
- ClutchTopUp
- TGG HUB's own ecosystem repository

Their omission from the portfolio catalogue does not exclude them from the AI knowledge architecture. Create a project record for each after owner review, with a public-safe description, verified status, evidence and disclosure level. The AI knowledge registry should account for every project, including projects not featured in the public portfolio.

Do not infer public claims from private planning conversations or private documentation. Such sources may help identify a project for registry completeness, but they do not become visitor-facing knowledge without explicit disclosure approval.

### 3.2 First-pass classification review

The Project Registry Draft records a branch-aware review of previously unresolved public repositories. The review inspects non-default branches where relevant and confirms that repository inclusion does not automatically make every repository a standalone product:

- **CV Studio** (`JJTGG/cv-generator`) is an owner-confirmed standalone project. Its README and product docs describe a local-first browser CV workspace with editing, local persistence, templates, JSON import/export and browser print/PDF. The latest main-commit build workflow passed and Vercel deployment metadata matches main; usability, accessibility and output quality remain untested.
- **Hello World** (`JJTGG/Hello-World`) is an educational learning resource and practice-repository template, not a commercial product.
- **Trading Signal Dropper** (`JJTGG/trading-signal-dropper`) has a substantive TypeScript implementation and test directories on `main`, despite a title-only README. No CI workflow/run or independent test execution was found. Trading performance, profitability, predictive accuracy, live operation and reliability are not established; keep public disclosure to its approved limited identity and high-level purpose.
- **Vortyx-T-0** is a decision-runtime prototype candidate: its `main` branch contains an event-submission/control-room interface, state retrieval and runtime decisions represented as `SPEAK`, `WAIT` and `SILENCE`. Its README is title-only, so the broader architecture and actual decision logic still require review.
- **ALVORA** has branch-aware evidence of an early prototype beyond the previous planning-only stage. Its prototype-branch CI passed on 2026-11-29. Correct the lifecycle to early prototype; no public deployment or production readiness was established. Keep public disclosure limited to identity, high-level purpose, early-stage lifecycle and availability. Architecture and implementation details remain internal.
- **BLACKBOX** has a substantive experimental implementation outside the default branch. The owner approved `limited` public disclosure of its high-level purpose (incident-response and engineering-operations platform), prototype classification, experimental-development stage and not-production-ready status. Detailed implementation and operational information remain internal.
- **Havenwell Pharmacy Demo** is a substantive fictional community-pharmacy website concept. Its README explicitly rules out a real pharmacy, medicine ordering, prescription handling, patient accounts and clinical services; any public summary must preserve those limitations.
- **freshclone** has no README or substantive project evidence in the inspected repository; retain it in repository discovery notes without inventing a project record.

These classifications are provisional and do not grant public-answer permission unless explicitly approved. ALVORA and BLACKBOX are exceptions for the limited fields stated above; their detailed technical material remains internal. For the other records, the proposed disclosure level, public field allowlist, lifecycle and availability boundaries are owner-approved; evidence-based technical verification and freshness checks are still required. Super Coin Viewer, Prospect Scout and FunWorld are excluded from the project inventory at the owner's direction. Other repositories with no meaningful activity or development during the two-year review window ending 2026-12-15 may also be excluded. Do not infer inactivity from `main` alone: inspect relevant branches, tags and commit history before making that determination.

## 4. Branch-aware discovery and exclusion policy

The repository inventory must not equate the default branch with the entire repository. Review relevant non-default branches, tags and commit history before classifying a repository as empty, inactive or lacking implementation. ALVORA and BLACKBOX demonstrate why this matters: meaningful architecture or prototype implementation exists outside `main`. Vortyx-T-0 demonstrates the inverse case: its default branch contains meaningful code despite a minimal README.

Apply the owner's exclusion filter to repositories with no meaningful activity or development in the two-year period ending 2026-12-15. Exclude Super Coin Viewer, Prospect Scout and FunWorld explicitly. Commit churn, automated pulses, README-only edits or branch names alone do not constitute meaningful project activity.

## 5. Material consistency and freshness issues

### 4.1 AI Arena status correction

The earlier audit incorrectly marked AI Arena unavailable. The owner confirms it is publicly accessible and currently in beta. The repository's current `main` branch contains a BYOK comparison route, a Hosted access path and a setup guide. Its README is stale and describes an earlier BYOK-only/no-account phase. Vercel confirms a verified production domain and a READY production deployment matching current main. Direct HTML retrieval failed, so user-facing HTTP behavior was not independently tested.

**Action:** preserve Public + Beta. The source supports the existence of BYOK and Hosted paths, but live operation, exact model lineup, pricing, quotas, age/account gates and provider behavior remain unverified. Do not repeat stale README statements as current.

### 4.2 About-page timeline

The About page currently states that the programming journey began in 2019. Other owner-provided career context places the beginning around 2018.

**Action:** owner must confirm the intended public date. Until then, omit the exact start year from AI answers.

### 4.3 Project lifecycle versus current deployment

The project schema separates lifecycle from availability, which is useful and must be preserved. A project can be in development while its marketing page is public, or be an experiment with no verified deployment.

**Action:** answers must distinguish:
- lifecycle (what stage the project is in);
- availability (whether a public site or preview is accessible);
- publication level (whether the portfolio chooses to feature it);
- evidence freshness (when the underlying fact was last checked).

Do not compress these dimensions into one generated status label.

### 4.4 Activity-feed limitations

The Activity page uses a third-party contribution calendar service and GitHub's limited public events feed. The page itself correctly warns that the event list is not a complete archive.

**Action:** the AI may link to the Activity page or describe its displayed data as a limited public feed. It must not use the feed to assert complete project history, exact work hours, feature completion or a comprehensive milestone timeline.

## 6. Special content boundaries

### 5.1 Open-source contribution

The Inalpha contribution record is unusually well-scoped: it identifies the merged PR, commit, contribution scope, work explicitly outside scope and verification notes.

Potential AI use:
- Explain the exact contribution.
- Distinguish the proposed accounting contract and integration test from runtime accounting implementation.
- Link directly to the public PR.

Before ingestion, verify the PR is still accessible and that all quantitative claims remain accurate. Do not imply project ownership or maintainership.

### 5.2 Collaboration attribution

The Beyond the Page record explicitly assigns story ownership to the collaborator and limits permitted public presentation to text. Preserve that attribution. Do not ingest story text, screenshots, photographs or other project media.

### 5.3 Partner relationships

The Partners page includes affiliate/referral relationships and tracked destination URLs. AI must not present these relationships as endorsements, recommendations or evidence of product quality.

For the initial MVP:
- Exclude referral URLs from the model corpus.
- Do not recommend brokers, exchanges, trading products or financial services.
- If a visitor asks about a listed relationship, direct them to the Partners page and its disclosures.
- Preserve the difference between partner, affiliate and referral-programme labels.

### 5.4 Contact information

The Contact page currently contains a hardcoded email address. Do not place the address in model context or generate it in AI responses. For contact questions, link to `/contact`. This keeps contact details controlled by the normal page and avoids a stale duplicate in the AI corpus.

## 7. Approved corpus policy and initial public-answer boundary

The owner approved a complete project-coverage policy on 2026-12-15: every project must have a place in the AI knowledge architecture, including projects absent from the current portfolio catalogue and projects that are paused, unavailable, experimental, private or internal. No project is to be silently excluded.

This is not blanket authorization to expose all project information. Every record must be classified by disclosure level, and the visitor-facing model may retrieve only explicitly approved fields. Internal-only records can exist for registry completeness while remaining inaccessible to public answer generation.

### Include in the knowledge architecture
- A registry record for every known project, with stable identity and owner-reviewed classification.
- Public-safe professional profile and project information after owner verification.
- Verified status, lifecycle, availability, capabilities, limitations and source evidence, with dates.
- Projects missing from the current portfolio catalogue, after owner review of what may be disclosed.

### Include in the initial public-answer corpus after owner verification
- A short professional profile derived from approved public About-page content.
- Project records explicitly approved for AI use.
- Approved technology, capability and limitation fields.
- Public website, portfolio-record and repository links.
- The verified Inalpha contribution record, with exact scope and PR link.
- The Beyond the Page collaboration summary with explicit attribution, if the owner wants collaboration questions supported.

### Keep inaccessible to the visitor-facing model initially
- Private repositories, private documentation and internal planning unless specific fields are explicitly approved for public disclosure.
- Unverified or stale claims as current facts; retain registry identity and mark status as unverified instead.
- Contact email addresses and direct personal contact details.
- Affiliate/referral tracking URLs and financial-product recommendations.
- Original third-party creative content and restricted media.
- Raw GitHub event payloads as a purported complete history.
- `/character` and `/world` content.
- Prior conversation history or personal memories as a source for visitor-facing answers.

The model must not receive this audit document as visitor-facing knowledge. It is an internal curation and governance artifact. The implemented corpus is maintained separately in `lib/ai/public-records.ts` and contains only the approved 30-record subset.

## 8. Knowledge manifest requirements

Before enabling Gemini, introduce an explicit manifest for each approved knowledge record. At minimum it should include:
- Stable knowledge ID.
- Record type and associated project slug, where applicable.
- Approved content fields.
- Approved source references.
- Owner-review status.
- `verifiedAt` timestamp.
- Optional review-by date or maximum freshness period.
- Public-use permission.
- Explicit exclusions or claim boundaries.

For project records, missing or stale verification must not remove the project from the registry. Instead, suppress unverified claims from current-status answers and clearly state when status cannot be confirmed. Historical facts can remain available when clearly dated and source-linked. Disclosure level and field-level permission must be checked independently of freshness.

The manifest should reference existing source records rather than duplicate their full content. Retrieval must apply field-level allowlists and must never include unapproved fields by default.

## 9. Implementation implications

1. Keep the existing portfolio records as the primary content source.
2. Do not use `lib/projects.ts` as the AI source because it is a reduced legacy projection.
3. Add an explicit AI knowledge manifest and deterministic retrieval layer only after owner content approval.
4. Do not introduce embeddings or a vector database for the initial corpus.
5. Do not fetch GitHub repositories dynamically for every visitor question.
6. Treat any future automated repository ingestion as a separate pipeline with a strict public-repository allowlist, field filtering, source URLs, timestamps and review gates.
7. Validate model-returned source IDs against the exact set retrieved for that request. Never accept model-invented URLs as citations.
8. Keep visitor questions and generated answers out of the durable knowledge corpus.

## 10. Owner approval complete; verification gates remain

The owner approved the consolidated classifications, disclosure boundaries, attribution rules and profile/content decisions on 2026-12-15. The remaining gates are evidence and implementation checks, not repeated owner approval:

1. Keep the programming-start year out of AI answers until the About page's displayed 2019 is reconciled with the owner's earlier 2018 context.
2. Preserve AI Arena's Public + Beta status per the owner's correction. Verify the live application and detailed BYOK/model behavior before describing specific capabilities.
3. Reconcile the remaining portfolio source conflicts for Agoré, AUREN and Fake OS; complete HTTP-level and feature-behavior checks. Trading Tools and Testing Ground deployment metadata matches inspected main commits, but neither metadata nor a READY build proves runtime behavior. Testing Ground's restricted-preview policy is owner-confirmed; Vercel metadata now indicates a likely enforcement gap because SSO excludes the attached project domain and password/trusted-IP protection are disabled. This remains a technical remediation item, not an owner-decision question.
4. Complete remaining HTTP/runtime and freshness checks for approved project candidates. Testing Ground's restricted-preview policy is owner-confirmed; its Vercel/app-level enforcement must be corrected and tested before any access statement or preview link. Trading Tools source review identifies Twelve Data as the API provider, but live market-data behavior and freshness remain unverified; quote responses expose no as-of timestamp. A field-level audit also removed Agoré's unsupported `verifiedCapabilities` field from its public allowlist. Meayu's latest observed production deployment predates current main.
5. Inalpha PR #257 merge state and exact contribution scope are now verified; preserve the narrow documentation/test attribution. Beyond the Page remains excluded from initial AI answers under the approved package.
6. Keep partner/affiliate/referral details outside the initial MVP corpus.
7. Build the profile summary only from approved public About-page facts and corroborated capabilities; no unsupported seniority or duration claims.
8. Complete remaining branch/runtime evidence checks for Agore-Android (physical-device behavior), pasinux (boot/runtime), Hello World and TGG HUB (public deployment), and BuildTrace Phase 0 (branch-specific workflow/build evidence).

## 11. Audit conclusion

The portfolio already has a useful structured content foundation. A separate vector database or duplicated project database is not justified for the initial MVP.

The remaining blocker is **source reconciliation and freshness**, not owner approval or retrieval technology. The AI must not turn stale or conflicting portfolio records into confident, current-sounding answers.

**Audit result:** complete project coverage and disclosure package owner-approved; branch-aware public repository discovery completed; source conflicts recorded in the Factual Verification Register; knowledge manifest contract and candidate records maintained; a conservative 30-record public/limited subset is implemented on `JJTGG-patch-1`; Testing Ground remains excluded pending access-control remediation; AI Arena public beta status corrected per owner; ALVORA and BLACKBOX limited disclosure boundaries preserved; fictional-demo limitations preserved; Super Coin Viewer, Prospect Scout and FunWorld excluded; CV Studio standalone classification owner-confirmed; private/internal details kept out of visitor-facing corpus. Gemini credentials, live provider behavior, HTTP-level runtime, feature and freshness checks remain outstanding. Assistant implementation changed only on the feature branch; no Production deployment or public-content release occurred.

**Candidate-record structural check (2026-12-15):** the draft contains 28 unique project IDs and three related records (one component, one contribution and one collaboration), with no duplicate IDs, direct email addresses, or `internal`/`hold` records. The Agoré `verifiedCapabilities` field was removed because capability-level evidence was absent. This is a documentation consistency check only; it is not formal schema validation and does not prove runtime retrieval isolation. The implemented 30-record subset has separate automated schema, provenance, disclosure, retrieval and citation tests; the wider candidate inventory remains documentation-only.

---

**Implementation state:** No Gemini integration, production knowledge manifest, new dependency, credential, database or deployment change was made by this audit. The manifest design is documentation only.
