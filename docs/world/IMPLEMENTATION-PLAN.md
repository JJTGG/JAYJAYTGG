# WORLD — Implementation Plan

**Document:** WORLD Implementation Plan
**Version:** 1.0
**Status:** Approved direction; execution plan
**Specification:** [TECHNICAL-SPECIFICATION.md](./TECHNICAL-SPECIFICATION.md)
**Target branch:** JJTGG-patch-1

## Operating constraints

- Work only on the existing preview branch JJTGG-patch-1.
- Do not deploy to production.
- Do not edit /character or character components/assets.
- Do not introduce characters, inhabitants or character simulation.
- Use free/open-source software, free-tier services and assets with compatible free licenses for the initial build. No paid assets, subscriptions, hosting upgrades or generation credits without a separate cost estimate and explicit approval.
- Prefer procedural/custom assets and public-domain/CC0 libraries; verify each asset's actual license and attribution requirements.
- Monitor free-tier quotas and stop before any action that would incur charges.
- Do not add unverified repositories to GitHub ingestion.
- Do not present browser-local state as shared persistence.
- Keep each phase reviewable and independently testable.

## Work sequence

### Workstream 0 — Repository and system audit

1. Inspect the current /world route, related components, styles, layout and current dependency versions.
2. Identify all legacy character/resource-simulation code that belongs exclusively to the old world prototype.
3. Record reusable application infrastructure and identify CSS/layout coupling.
4. Confirm current preview-branch state and production isolation.
5. Verify and register all eight project repositories across their respective owners: `JJTGG/Agore`, `JJTGG/ai-arena`, `JJTGG/clutchtopup`, `JJTGG/NEXVARIN`, `JJTGG/BuildTrace`, `JJTGG/LINKSPAN`, `JJTGG/trading-tools` and `TGG-HUB-Ecosystem/tgg-hub`. All eight were confirmed public and not archived on 2026-12-15. `JJTGG/BuildTrace` uses `master`; the other seven use `main`.

Deliverables:
- Current-state audit (`REPOSITORY-AUDIT.md` — initial audit recorded; full directory/reference scan remains open).
- Legacy removal boundary (provisional; confirm the complete `app/world/` directory and repository-wide references before deletion).
- Verified repository registry (`TECHNICAL-SPECIFICATION.md` — eight sources across two owners).

Exit gate: No implementation changes until the replacement architecture and deletion boundary are understood.

### Workstream 1 — World blockout and rendering proof

1. Define the initial region layout, terrain silhouette, landmarks and project territory positions.
2. Add the minimal Three.js / React Three Fiber integration needed for a representative scene.
3. Prove 360-degree look-around and world-overview camera behaviour.
4. Prove first-person and flight navigation with desktop and touch input.
5. Establish rendering profiles and a WebGL fallback path; test WebGPU only as an enhancement.
6. Measure loading, frame time and memory on representative desktop and mobile hardware.

Deliverables:
- Written world blockout and location map.
- A representative real-time 3D prototype.
- Device/performance findings and revised asset budgets.

Exit gate: The scene must demonstrate genuine real-time 3D and usable exploration on the supported device baseline before detailed environment production begins.

### Workstream 2 — World foundation

1. Replace the existing /world survival/character simulation with the new world foundation.
2. Implement terrain, world coordinate conventions, camera rig and scene lifecycle.
3. Add progressive loading, error handling, graphics settings and reduced-motion behaviour.
4. Establish reusable environment, material, lighting and location abstractions.
5. Add a restrained world interface that does not dominate the environment.

Deliverables:
- An explorable initial landscape.
- 360-degree look-around and world overview.
- Responsive controls and adaptive rendering.

Exit gate: Stable preview build with no character systems and no fabricated world activity.

### Workstream 3 — Geography, locations and exploration

1. Implement the approved initial regions and natural landmarks.
2. Place the eight project territories only after repository identity and project status verification.
3. Create distinct visual identities for each project location.
4. Add location discovery, contextual inspection, map navigation and return-to-overview behaviour.
5. Add selected interiors only where they materially improve exploration.

Deliverables:
- Connected world geography.
- Project location directory and overview map.
- Inspectable project facilities.

Exit gate: Visitors can navigate between meaningful locations and understand the world layout without relying on a conventional portfolio dashboard.

### Workstream 4 — Environmental simulation

1. Specify the active-session clock and deterministic environmental state model.
2. Implement day/night lighting, weather, wind, cloud motion, water and vegetation effects in a measured order.
3. Ensure environmental motion stops or is suspended when the world session is inactive, with no closed-site catch-up.
4. Add optional location-aware environmental audio, muted by default.
5. Add controls for motion, audio and graphics quality.

Deliverables:
- Coherent environmental behaviour.
- Explicit simulation clock semantics.
- Accessible visitor controls.

Exit gate: Environmental effects are consistent, performant and do not imply unobserved activity.

### Workstream 5 — GitHub registry and ingestion

1. Use the seven verified `JJTGG` repositories plus the separately owned `TGG-HUB-Ecosystem/tgg-hub` repository.
2. Register `TGG-HUB-Ecosystem/tgg-hub` as the central ecosystem location and account for its separate GitHub organisation owner and access boundary.
3. Define the allowlist and project-to-location registry.
4. Define supported GitHub event types, normalization schema and source attribution.
5. Choose polling or webhook ingestion based on deployment constraints, rate limits and cost.
6. Define archival/backfill policy because the public Events API is not a permanent history source.
7. Implement validation, deduplication, idempotency and source-unavailable states.

Deliverables:
- Verified repository registry.
- Normalized event schema.
- Tested ingestion and archival design.

Exit gate: Every accepted event is traceable to a public source record; duplicate or unavailable events cannot fabricate world developments.

### Workstream 6 — World consequences and shared persistence

1. Define deterministic event-to-world rules and milestone thresholds.
2. Separate immutable source events from derived world interpretations.
3. Select the database and hosting architecture after a cost and operational review.
4. Implement shared authoritative state, state versioning, backups and recovery.
5. Define concurrency and replay behaviour.
6. Ensure projects can be paused, inactive or unavailable without losing historical records.

Deliverables:
- Versioned world state model.
- Deterministic event projection rules.
- Shared persistence and recovery path.

Exit gate: Multiple visitors observe the same canonical civilization state, and every meaningful change has traceable provenance.

### Workstream 7 — Hardening and preview acceptance

1. Test desktop and mobile controls across the defined device matrix.
2. Test WebGL failure, reduced capability, loading failures and offline/source-unavailable states.
3. Test keyboard navigation, focus, contrast, reduced motion and audio defaults.
4. Test privacy boundaries and ensure no private GitHub information or credentials reach the client.
5. Test event duplication, replay, rate limiting, stale data and recovery.
6. Profile frame time, memory, asset transfer and initial load.
7. Validate /activity remains functional and is not unintentionally regressed.
8. Review the complete preview experience before any production discussion.

Deliverables:
- Test results and known limitations.
- Performance and accessibility findings.
- Preview acceptance checklist.

Exit gate: All critical correctness, privacy, accessibility and stability issues are resolved or explicitly accepted before production authorization is requested.

## Cross-cutting engineering rules

- Keep world simulation, GitHub integration, persistence and rendering in separate modules.
- Treat external GitHub payloads as untrusted input.
- Keep secrets server-side.
- Use stable IDs and schema versions for project records, source events, locations and world-state changes.
- Preserve provenance from source event to derived world change.
- Do not make the world depend on a continuously running client tab for canonical persistence.
- Do not silently degrade to a pre-rendered video or static illustration if real-time 3D fails; show a clear fallback experience.
- Keep the experience useful when no new GitHub events are available.
- Do not implement future character support as part of this plan; only avoid architectural decisions that unnecessarily prevent a later, separately approved phase.

## Review checkpoints

| Checkpoint | Required review |
|---|---|
| After Workstream 0 | Repository audit, exact project identities and removal boundary |
| After Workstream 1 | Rendering feasibility, world blockout and device performance |
| After Workstream 2 | Core scene and camera interaction |
| After Workstream 3 | Geography, project locations and visitor navigation |
| After Workstream 4 | Environmental simulation and clock semantics |
| After Workstream 5 | GitHub source integrity and archival strategy |
| After Workstream 6 | Shared persistence, provenance and recovery |
| After Workstream 7 | Preview quality, privacy, accessibility and stability |

## Authorization boundaries

This plan authorizes documentation and staged work on the preview branch only. It does not authorize:

- Production deployment or changes to production.
- Paid infrastructure, paid assets, subscriptions or generation credits.
- Private GitHub repository ingestion.
- Changes to character routes, components or assets.
- Automatic onboarding of additional projects.

Any such action requires separate explicit approval.

---

**Baseline:** Approved by the project owner on 2026-12-15.
**Repository verification update:** Eight project repositories verified on 2026-12-15 across the `JJTGG` account and the separate `TGG-HUB-Ecosystem` organisation.
**Cost policy:** Free/open-source assets and free-tier services only unless separately approved.
**Implementation status:** Workstream 0 is in progress. Initial remote source audit and eight-repository verification are recorded. Full route-directory/reference scan, local branch/build validation and final safe replacement boundary remain outstanding. No application code has been changed.