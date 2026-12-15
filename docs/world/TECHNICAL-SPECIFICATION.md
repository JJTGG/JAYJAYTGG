# WORLD — Technical Specification

**Document:** WORLD Technical Specification
**Version:** 1.0
**Status:** Approved baseline; implementation not yet started
**Repository:** JJTGG/JAYJAYTGG
**Target branch:** JJTGG-patch-1
**Route:** /world

## 1. Purpose

WORLD is a photorealistic, real-time, explorable digital environment representing the development of the JAYJAYTGG project ecosystem. It is intended to feel like a coherent place with geography, infrastructure, environmental systems and a traceable history—not a conventional portfolio page, decorative 3D background or resource-management game.

The environment is the primary experience. Portfolio navigation and explanatory interfaces must remain subordinate to it.

## 2. Approved product decisions

- Build the world before introducing inhabitants or characters. Characters are explicitly out of scope for this phase.
- Use a natural landscape that develops into a technological civilization.
- Create one interconnected world divided into distinct regions, with progressive expansion rather than an enormous empty map.
- Provide 360-degree look-around, first-person ground exploration, free-flight exploration, zoom, aerial viewpoints and a world-scale overview.
- Support desktop and mobile, with adaptive controls and rendering quality.
- Use real-time 3D rendering and realistic raster textures, terrain, materials, models, lighting and environmental effects.
- Do not use vector illustrations, generic decorative artwork, pre-rendered video as a substitute for explorable 3D, or CSS effects pretending to be a 3D world.
- Use deterministic simulation rules. Do not use LLMs to decide world state.
- GitHub activity is the source of meaningful civilization development. Do not fabricate project activity or milestones.
- Preserve historical world changes and make the real source record inspectable.
- The world must not claim to have simulated activity while it was closed or inactive.
- Use shared authoritative world state as the intended persistence model; browser storage may hold visitor preferences but is not the canonical world database.
- Environmental audio is optional, muted by default and visitor-controlled.
- Keep development on the existing preview branch. Production deployment is not authorized by this specification.

## 3. Initial project registry

The initial logical registry contains eight projects:

| Project | World representation |
|---|---|
| Agoré | `JJTGG/Agore` — social infrastructure and an established territory |
| AI Arena | `JJTGG/ai-arena` — AI research and experimentation facility |
| ClutchTopUp | `JJTGG/clutchtopup` — commerce and transaction infrastructure |
| NEXVARIN | `JJTGG/NEXVARIN` — core engineering, systems and deployment infrastructure |
| BuildTrace | `JJTGG/BuildTrace` — build and project traceability infrastructure |
| LINKSPAN | `JJTGG/LINKSPAN` — integration, orchestration and connectivity infrastructure |
| TGG HUB | Ecosystem coordination and central hub; no dedicated `TGG HUB` repository was found in the accessible `JJTGG` repositories, so it is a logical world location and must not ingest events until its source repository is explicitly identified |
| Trading Tools | `JJTGG/trading-tools` — decision-support and analytical facility

Registry rules:

- The seven code repositories listed above were verified against the authenticated `JJTGG` GitHub account on 2026-12-15; all are public and not archived at verification time. Default branches: `main` except `JJTGG/BuildTrace`, whose default branch is `master`.
- `JJTGG/trading-tools` is confirmed to exist. Its README describes a trading decision-support workspace, and the repository reports active development.
- TGG HUB remains an approved eighth world identity, but no dedicated repository named TGG HUB or TGG-DIGITAL-HUB was found in the accessible repositories. Represent it as the ecosystem's central hub without GitHub event ingestion until the owner identifies the correct source repository.
- Repository visibility and status can change; verify again before enabling ingestion.
- Each project requires an explicit repository allowlist entry and an approved mapping to a world location.
- A registered project may be inactive, paused, unavailable or under redevelopment. Its state must reflect verified facts; registration does not imply active development.
- Do not add further projects automatically. New entries require explicit approval and classification.
- Preserve project history when a project becomes inactive or unavailable.

## 4. World geography and structure

The world combines natural geography with progressively developed infrastructure. The initial environment should include a coherent, connected landscape with a small number of distinctive regions and recognizable natural landmarks. Candidate terrain includes mountains, valleys, forests, rivers, lakes, coastlines and open plains.

Do not generate a huge map populated by meaningless empty terrain. Build a visually convincing, bounded initial world and expand it only when there is a defined experience or project need.

Each project location should have a distinct architectural and environmental identity derived from its actual purpose. Avoid eight interchangeable office buildings. The world overview must communicate the geography and the relative locations of project territories.

Exact region names, map dimensions, coordinates, terrain layout, architectural language and the initial set of landmarks remain design tasks for the world blockout. They must be documented before detailed asset production.

## 5. Visitor exploration and controls

Required modes:

1. Explore: first-person ground-level movement and inspection.
2. Fly: free aerial movement across the accessible world.
3. Overview: a world-scale camera for understanding geography and locating project territories.

Required capabilities:

- Full horizontal and vertical 360-degree camera look-around.
- Smooth camera movement, zoom and viewpoint transitions.
- Desktop keyboard and pointer controls.
- Mobile touch controls with clear, discoverable affordances.
- Collision and movement boundaries where needed to prevent unintended traversal through terrain or structures.
- Inspectable project locations and infrastructure.
- Selected accessible building interiors only where they provide meaningful information or exploration value.
- A discreet compass, current-location indicator, optional map and clear return-to-overview action.

Do not make every building enterable by default. Prioritize a coherent exterior world and implement interiors selectively.

## 6. Rendering and asset architecture

Approved technical direction:

- Integrate with the existing Next.js App Router and React application.
- Use Three.js with React Three Fiber as the proposed browser 3D rendering foundation.
- Treat WebGL as the compatibility baseline and WebGPU as an optional enhancement when supported and stable.
- Use physically based materials, realistic lighting, shadows, atmospheric effects, terrain and optimized 3D assets.
- Use level of detail, frustum culling, instancing where appropriate, texture compression and progressive asset loading.
- Build a rendering-quality profile that adapts to device capability and user preference.
- Keep simulation/domain logic separate from rendering and presentation code.

Three.js is not Unreal Engine 5. The visual target is high realism, but identical Unreal Engine rendering quality must not be promised. The chosen stack must be validated with a representative performance prototype before large-scale asset production.

**Free-first constraint:** The initial build must use open-source software, free services/free tiers and assets with clearly compatible free licenses. No paid asset generation, paid model/texture packs, subscriptions, hosting upgrades or other paid service spend is authorized. Prefer procedural terrain and custom modelling with Blender; use public-domain/CC0 assets and textures where suitable (for example, Poly Haven and ambientCG), while checking the exact license and attribution requirements of every downloaded asset. Do not assume every asset on a marketplace is free or commercially reusable. Prefer self-hosted static assets and existing project infrastructure where practical. Any free-tier service must be evaluated for quotas, bandwidth, storage, build limits, rate limits, reliability, data export and migration before adoption. A free tier is not a guarantee of permanent zero cost.

## 7. Environmental simulation

Environmental systems may include:

- Day/night lighting transitions.
- Weather states and transitions.
- Cloud movement, wind, vegetation motion and flowing water.
- Location-dependent atmospheric conditions.
- Seasonal variation only if it can be represented consistently and efficiently.

Environmental animation must be stateful and purposeful, not a collection of unrelated decorative effects. The simulation must not imply that the world progressed while the application was closed. During an active visit, local visual animation may run; canonical civilization state must remain governed by the authoritative world-state rules.

Environmental simulation parameters, clock semantics, synchronization policy and deterministic replay requirements must be specified before implementation.

## 8. GitHub ingestion and event interpretation

GitHub is the authoritative source for project-development events. The integration should use public information only and an explicit repository allowlist.

Proposed event interpretation:

| GitHub source event | Possible world interpretation |
|---|---|
| Repository created or made public | Establishment of a project territory or facility |
| Push or commit | Verified construction, engineering or refinement progress |
| Pull request opened | Proposed integration or planned change |
| Pull request merged | Integrated infrastructure or completed integration milestone |
| Review or review comment | Inspection, collaboration or refinement |
| Issue opened or commented | Investigation or maintenance work |
| Issue closed | Recorded resolution or maintenance milestone |
| Release published | A versioned project milestone or completed facility phase |

These are interpretations, not literal claims about physical construction. The interface must preserve a clear distinction between:

- Source facts: event type, repository, actor where public, timestamp, source URL and relevant GitHub identifiers.
- World interpretation: the location, structure, visual state or narrative label used to represent that event.

Every material world change must be traceable to one or more source records or to an explicitly documented deterministic environmental rule. Event processing must be idempotent so duplicate API deliveries cannot create duplicate milestones.

The GitHub public Events API is not a permanent archive. Long-term historical completeness requires a separate ingestion and archival mechanism. The exact polling or webhook design, rate-limit strategy, backfill policy, event retention and source-of-truth rules remain to be specified. If data is unavailable, show a truthful resting or source-unavailable state; never invent activity.

## 9. Persistence, time and history

Intended model:

- Shared authoritative world state across visitors.
- Durable project registry, world locations, event records and milestone history.
- Browser storage limited to non-authoritative preferences such as control settings or graphics quality.
- No simulation catch-up that pretends the world was active while closed.
- World-state updates derived from verified GitHub events or explicitly defined simulation rules.
- Historical records remain inspectable after a project becomes inactive.

A database and hosting provider have not yet been selected. Selection must account for cost, free-tier limits, operational complexity, backups, access control, data residency considerations and migration risk. Do not introduce a paid backend without a separate cost review and explicit approval.

Define the exact meaning of active/inactive, the canonical simulation clock, concurrent visitor behaviour, conflict resolution, state versioning, event replay and recovery before implementing shared persistence.

## 10. Visitor interface and accessibility

The world should occupy the primary visual field. Interface elements should be restrained and contextual rather than presented as a permanent dashboard.

Required interface capabilities:

- Initial loading and asset-readiness feedback.
- World map and location discovery.
- Contextual inspection of projects and infrastructure.
- World-history view with source links.
- Clear labels distinguishing factual GitHub records from fictional world representations.
- Camera, audio and graphics settings.
- Loading, offline, unavailable-data and reduced-capability states.

Accessibility requirements:

- Keyboard-operable navigation and controls.
- Touch-accessible controls with adequate target sizes.
- Visible focus and readable interface contrast.
- Reduced-motion support and a way to disable nonessential camera or environmental motion.
- Audio muted by default with explicit controls.
- A usable fallback when WebGL/WebGPU or required device capabilities are unavailable.

## 11. Audio

Optional location-aware environmental sound may include wind, water, rain, thunder and other appropriate ambience. Audio must be muted by default, user-controlled and respectful of browser autoplay restrictions. Background music is not required for the initial release.

## 12. Security and privacy

- Use public GitHub data only for this experience.
- Keep credentials and tokens server-side; never expose secrets in client bundles or browser storage.
- Validate and normalize external event payloads before they affect canonical world state.
- Enforce repository allowlisting and idempotent processing.
- Prevent visitor input from mutating shared world state unless a separately reviewed feature explicitly permits it.
- Avoid unnecessary visitor tracking or collection of personal information.
- Do not expose private repository names, events, branches, code or metadata.

## 13. Performance and compatibility

Target desktop and mobile browsers. Aim for 60 FPS on capable devices, while accepting lower frame rates on constrained hardware. The experience must adapt quality rather than blocking access.

Required engineering measures include:

- Progressive loading and a useful initial scene before optional assets finish loading.
- Terrain and model level of detail.
- Frustum culling and efficient draw-call management.
- Compressed textures and appropriately sized assets.
- Bounded memory use and cleanup of GPU resources.
- Device-aware graphics presets and user overrides.
- Monitoring of load time, frame time, memory pressure and rendering failures during testing.

Performance thresholds must be measured on a defined representative device matrix before release. Do not claim broad device compatibility based only on a desktop development machine.

## 14. Delivery phases

### Phase 0 — Technical validation and detailed design

- Audit the existing /world route and related styles/components.
- Define the world blockout, region layout, project-location mapping and camera/control model.
- Prototype Three.js / React Three Fiber inside the current application.
- Validate mobile and desktop rendering, asset loading and performance.
- Verify all eight repository identities; Trading Tools remains blocked until verified.
- Specify GitHub ingestion, shared persistence and simulation clock semantics.
- Review asset licensing, hosting and cost before acquisition or generation.

Exit criteria: architecture decisions are documented, a representative prototype demonstrates technical feasibility, and unresolved provider/cost decisions are explicit.

### Phase 1 — World foundation

- Replace the old character/resource-survival prototype with the new world foundation.
- Implement the initial terrain blockout, world camera, 360-degree look-around and overview.
- Establish rendering quality profiles and responsive input.
- Keep all character-related routes and components untouched.

### Phase 2 — Exploration and locations

- Implement first-person and flight exploration.
- Add navigation, location discovery and contextual inspection.
- Establish distinct project territories and world map navigation.

### Phase 3 — Environmental systems

- Implement active-session environmental animation and weather/lighting systems.
- Add optional environmental audio and accessibility controls.

### Phase 4 — GitHub-driven development

- Implement allowlisted repository ingestion.
- Normalize source events and map them to deterministic world changes.
- Add source attribution, idempotency and truthful empty/error states.

### Phase 5 — Persistence, hardening and preview validation

- Implement the approved shared persistence model.
- Validate history, recovery, concurrency and event replay.
- Test security, privacy, accessibility, mobile compatibility and performance.
- Validate the complete experience on preview deployments.

Production deployment requires separate explicit authorization.

## 15. Explicit exclusions

- No characters or inhabitants in this phase.
- No changes to /character or character assets/components.
- No LLM-driven world decisions.
- No fabricated GitHub events, project activity or milestones.
- No pre-rendered video as a substitute for explorable real-time 3D.
- No automatic inclusion of unapproved repositories.
- No paid infrastructure, asset purchases or generation credits without separate approval.
- No production deployment under this authorization.

## 16. Open implementation decisions

The product direction is approved. The following implementation details must be resolved during Phase 0 rather than assumed:

1. TGG HUB's source repository, if it should contribute GitHub events; seven code repositories are verified, while TGG HUB currently remains a logical central-hub location only.
2. Exact world dimensions, region names, terrain layout and initial landmarks.
3. Representative device matrix and minimum graphics profile.
4. Final rendering library versions and WebGPU fallback behaviour.
5. Asset sourcing, licensing, custom modelling and hosting pipeline.
6. GitHub ingestion mechanism, backfill limits, archival storage and rate-limit handling.
7. Database/hosting provider and the cost ceiling for shared persistence.
8. Canonical world clock, active-session semantics and concurrent visitor rules.
9. Exact event-to-world transformation rules and milestone thresholds.
10. Performance budgets, accessibility test plan and release acceptance thresholds.
11. Confirm that the selected hosting/database combination can remain within free-tier quotas for the expected preview and initial usage; define a hard stop before any paid upgrade.

These are implementation specifications, not permission to incur costs or deploy to production.

## 17. Approval and change control

This document records the approved baseline for the WORLD experience. Changes to core product decisions—especially the no-characters boundary, GitHub source-of-truth principle, shared-world objective, real-time 3D direction and production restriction—require explicit review.

Technical adjustments may be made when prototypes or testing expose genuine constraints. Any such adjustment must be documented with its rationale and impact rather than silently changing the product direction.

---

**Baseline:** Approved by the project owner on 2026-12-15.
**Repository verification update:** Seven project repositories verified on 2026-12-15; TGG HUB remains a logical central hub without an identified event-source repository.
**Cost policy:** Free-first; paid services and assets require separate explicit approval.
**Implementation status:** Not started by this document.