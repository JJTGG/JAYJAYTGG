# WORLD — Repository Audit

**Date:** 2026-12-15  
**Repository:** `JJTGG/JAYJAYTGG`  
**Target branch:** `JJTGG-patch-1`  
**Scope:** Workstream 0 — current-state audit only  
**Status:** Initial audit completed; no application code changed

## 1. Branch and change boundary

- The WORLD documentation and this audit are committed to `JJTGG-patch-1`.
- The production/default `main` branch was not targeted by these changes.
- No application source files, dependencies, lockfiles, deployment settings or production resources were changed.
- The `/character` route and its components/assets are outside this workstream and must remain untouched.

## 2. Existing application stack

Verified from `package.json`, `package-lock.json`, `tsconfig.json` and `app/layout.tsx`:

- Next.js App Router, Next.js `16.3.6`.
- React and React DOM `19.3.0`.
- TypeScript `7.0.2`.
- Tailwind CSS `4.3.3`.
- Vercel Analytics is already installed.
- No Three.js, React Three Fiber, Drei, WebGL helper library or 3D asset pipeline is currently declared in the application dependencies.
- TypeScript strict mode is enabled.
- Existing scripts include `dev`, `build` and `start`.

The existing application can host a client-rendered 3D route, but the renderer and related dependencies have not yet been added or validated.

## 3. Existing /world implementation

The route is implemented in `app/world/page.tsx` (approximately 1,021 lines at audit time). A recursive repository tree inspection of the target branch confirms `app/world/` contains only this `page.tsx`; there is no `app/world/layout.tsx`, route-specific stylesheet, sibling component, asset or route handler.

It is a self-contained client component. Its direct imports are Next.js `Link` and React `useEffect`/`useState`; it does not import a separate world renderer or world-specific component library.

The current experience is a small survival/resource-management simulation with:

- One simulated founder/inhabitant and life status.
- Hunger, energy, health, age and survival state.
- Food and material inventories, finite resource sites and gathering.
- Field Shelter and Workshop construction progression.
- An autonomous deterministic decision loop.
- A world-day timer with selectable speed.
- A local event/history list.
- Browser `localStorage` persistence under `jayjaytgg-living-civilization-v1`.
- Visibility-based pause behaviour and local save-recovery handling.

This implementation is materially different from the approved WORLD product. It has no explorable real-time 3D scene, terrain renderer, 360-degree camera, first-person traversal, free-flight mode, world overview, project-territory system or GitHub-backed source history.

The existing route's local simulation state is not suitable as canonical persistence for the approved shared world. Do not migrate its survival state or treat its locally generated events as real project history.

## 4. Shared layout and styling coupling

The root `app/layout.tsx` currently wraps every route with the shared:

- `Header`
- `Footer`
- Skip-to-content link and `#page-content` wrapper
- Global theme initialization
- Vercel Analytics
- Global stylesheet

The shared stylesheet `app/globals.css` defines the site's Tailwind v4 import, typography, theme tokens, colour scheme, accessibility foundations, motion utilities and global element defaults.

The current /world page uses the shared CSS variables and Tailwind utility classes; it does not import a dedicated world stylesheet.

The approved immersive experience may need a route-specific presentation shell that suppresses or replaces the ordinary portfolio header/footer while preserving global theme, accessibility and analytics behaviour where appropriate. This requires a deliberate App Router layout decision. Do not modify the root layout or global stylesheet casually, because those are site-wide dependencies.

## 5. Initial safe replacement boundary

The legacy simulation is contained in `app/world/page.tsx` based on the inspected source. The likely replacement boundary is that route file and any future, explicitly identified /world-only modules/assets.

Before deleting or replacing it:

1. Inspect the complete `app/world/` directory and confirm there are no sibling route files, styles, assets or server handlers that need preservation.
2. Search the repository for imports, links, tests or references to legacy symbols and the localStorage key.
3. Confirm whether any other route or component depends on the legacy world types or simulation helpers.
4. Preserve the separate `/character` route and all character components/assets; no broad character-related deletion is permitted.
5. Decide the immersive route-shell strategy before changing root layout or global CSS.

No deletion or replacement has been performed in this audit.

A repository-wide GitHub code search for the legacy storage key (`jayjaytgg-living-civilization-v1`), core simulation identifiers (`WorldState`, `advanceOneDay`) and the legacy `Field Shelter` structure found matches only in `app/world/page.tsx`. This is a strong indication that the legacy simulation is isolated, but GitHub code search is not a substitute for a local full-text scan of the checked-out branch. A link/reference search for `/world` did not return matches; route discovery and navigation behaviour must still be checked locally.

## 6. Project source registry

Eight project sources are now identified across two GitHub owners:

| Project | Repository | Owner boundary |
|---|---|---|
| Agoré | `JJTGG/Agore` | JJTGG |
| AI Arena | `JJTGG/ai-arena` | JJTGG |
| ClutchTopUp | `JJTGG/clutchtopup` | JJTGG |
| NEXVARIN | `JJTGG/NEXVARIN` | JJTGG |
| BuildTrace | `JJTGG/BuildTrace` | JJTGG |
| LINKSPAN | `JJTGG/LINKSPAN` | JJTGG |
| Trading Tools | `JJTGG/trading-tools` | JJTGG |
| TGG HUB | `TGG-HUB-Ecosystem/tgg-hub` | TGG-HUB-Ecosystem |

All eight were verified on 2026-12-15 as public and not archived. `JJTGG/BuildTrace` uses `master`; the other seven use `main`. TGG HUB's repository is separately owned by the `TGG-HUB-Ecosystem` organisation and must be treated as a cross-owner source in future ingestion design. Repository identity does not itself prove that event ingestion credentials, organisation-level access or API permissions are configured.

## 7. Validation status

The current branch was built by Vercel as a preview deployment after the documentation-only audit commit `e5b1ced2d431f1b5d0380f99d4a1c044f990d4d0`.

- Vercel project: `jayjaytgg` (`prj_QFdmD88lHfxjNjLlzGcD4v4bA5AP`).
- Preview deployment: `dpl_GyE3eWMtgjPFyYtWjkTAdcYSrRbg`.
- Branch: `JJTGG-patch-1`.
- Commit: `e5b1ced2d431f1b5d0380f99d4a1c044f990d4d0`.
- Deployment state: `READY`.
- Preview URL: `https://jayjaytgg-g4khobsgd-jayjaytgg-s-projects.vercel.app`.

This confirms the existing application builds and deploys successfully on Vercel for the audited commit. It is not a local build, does not validate uncommitted local files, and does not test a future 3D implementation. No production deployment was created.

Remaining limitations:

- A local full-text scan of the user's former working tree cannot be performed because terminal access is unavailable. Remote GitHub code search found only the route file for the legacy identifiers; the committed remote branch is the authoritative scope for the next changes.
- Confirm the branch head and clean working-tree state in the user's local checkout before local implementation.
- Run local build/static checks if local access is restored. The current remote branch already passed a Vercel preview build.
- Decide the route-shell/layout approach.
- Complete the region/project-territory blockout and technical prototype plan.
- Validate the exact renderer/library versions and device/performance baseline before detailed asset work.

## 8. Workstream 0 outcome

**Completed:** Remote repository tree inspection; legacy route isolation review; global layout coupling identification; repository-wide remote search for key legacy symbols; eight-source registry correction; successful Vercel preview build of the audited branch.

**Remaining:** Local-only working-tree verification is unavailable. The route-shell decision and technical feasibility prototype belong to Workstream 1.

**Outcome:** The committed remote branch is sufficiently understood to begin a contained Workstream 1 rendering prototype. Do not remove legacy files or modify `/character`. Keep the existing `/world` route intact until the new renderer is proven.
