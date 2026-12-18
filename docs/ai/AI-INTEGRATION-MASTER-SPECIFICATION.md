# JAYJAYTGG — AI Integration Master Specification

**Document:** AI Integration Master Specification  
**Version:** 1.18  
**Status:** Phase A knowledge foundation and Phase B corpus are implemented; Gemini provider adapter, Preview-only endpoint and assistant test page are implemented on `JJTGG-patch-1`; GitHub Actions run `49650384027` passed typecheck, 26 policy/corpus/assistant tests and full build; owner-side Gemini credentials, account eligibility and live Preview test remain pending
**Product direction:** Approved  
**Primary AI provider:** Google Gemini  
**Repository:** `JJTGG/JAYJAYTGG`  
**Target branch:** `JJTGG-patch-1`  
**Date:** 2026-12-15 (reviewed and updated)

## 1. Executive summary

**Companion audit:** [AI Knowledge Corpus Audit](./KNOWLEDGE-CORPUS-AUDIT.md) records source review and disclosure boundaries. The [Project Registry Draft](./PROJECT-REGISTRY-DRAFT.md) records the expanded project inventory. The [Consolidated Owner Review Package](./OWNER-REVIEW-PACKAGE.md) records owner approval. The [Factual Verification Register](./FACTUAL-VERIFICATION-REGISTER.md) records source conflicts and inspected revisions; the [Knowledge Manifest Design](./KNOWLEDGE-MANIFEST-DESIGN.md) defines the implemented retrieval contract; the [Public Knowledge Records Draft](./PUBLIC-KNOWLEDGE-RECORDS-DRAFT.md) remains the wider curation reference; and [Protected Preview Setup](./PREVIEW-SETUP.md) documents owner-side Gemini credential configuration.

JAYJAYTGG will evolve into an intelligent portfolio experience: a conventional, fully usable professional portfolio enhanced by shared AI reasoning, evidence-grounded project knowledge, contextual exploration, adaptive presentation and optional multimodal interaction.

The product is not a generic chatbot embedded in a website. Intelligence should be available where it provides value: across portfolio discovery, project records, technical explanations and selected interactive experiences. No visitor should need to use AI to understand or navigate the portfolio.

Google Gemini is the selected AI provider. Gemini integration will be isolated behind a server-side provider adapter and a shared Experience Intelligence Engine. Deterministic application logic remains responsible for navigation, theme changes, state transitions and all consequential application actions.

The portfolio must remain functional when Gemini is unavailable, disabled or over quota.

The consolidated [Implementation Plan](./IMPLEMENTATION-PLAN.md) defines the next execution sequence, bounded evidence gates and separate authorization requirements.

## 2. Product objectives

1. Help visitors discover the work most relevant to their stated interests.
2. Make project architecture, implementation decisions, constraints and status easier to investigate.
3. Answer questions using verified public portfolio information and traceable evidence.
4. Provide useful contextual interaction without forcing visitors into a chatbot.
5. Demonstrate practical engineering through real, clearly labelled interactive experiences.
6. Extend existing command and voice capabilities rather than duplicating them.
7. Maintain a reliable record of verified project development activity.
8. Protect the owner, visitors, credentials and project information.
9. Keep initial operating costs at zero where feasible; no paid usage or infrastructure without separate explicit approval.

## 3. Product principles and boundaries

### 3.1 Core principles

- Evidence before fluency: a confident answer is not necessarily a correct answer.
- Explicit status: distinguish launched, beta, in development, paused, experimental, proposed and archived work.
- Source traceability: important factual claims should link to the relevant project record, repository, release or public document.
- Deterministic control: AI may interpret intent, but application code validates and executes permitted operations.
- Visitor choice: conventional navigation and controls remain first-class.
- Minimal data: do not collect or retain visitor information without a defined purpose and disclosed behaviour.
- Graceful degradation: AI failure must not break portfolio navigation or project pages.
- No artificial autonomy: do not portray scheduled, background or autonomous activity that is not actually implemented.

### 3.2 Explicit non-goals

- A generic floating chatbot as the portfolio's defining feature.
- An AI-generated biography, résumé or invented project descriptions.
- AI-generated claims about shipped functionality, usage, revenue, users or milestones.
- An unrestricted agent with arbitrary access to application internals, external services or user data.
- AI-controlled changes to public portfolio content.
- Unapproved contact, email, payment, account, repository or other write actions.
- Voice-only navigation or mandatory microphone access.
- Persistent visitor profiling, sensitive inference or undisclosed tracking.
- AI-generated media or decorative AI features without a concrete visitor benefit.
- Replacing existing project pages or the portfolio's identity with an AI interface.

## 4. Repository audit baseline

The following observations were verified against `JJTGG-patch-1` on 2026-12-15. They describe the inspected branch, not a claim that every live deployment has identical contents.

### 4.1 Existing stack

- Next.js App Router: `16.3.6`
- React and React DOM: `19.3.0`
- TypeScript: `7.0.2`, strict mode enabled
- Tailwind CSS: `4.3.3`
- Vercel Analytics is installed.
- Existing scripts: `dev`, `build`, `start`.
- No Gemini SDK, AI provider integration, dedicated AI API route, vector database or AI-specific dependency was found in the inspected repository tree.
- Existing hosting is Vercel. No hosting upgrade is authorized.

### 4.2 Existing portfolio foundations

- `lib/portfolio/projects.ts` contains curated project records.
- `lib/portfolio/types.ts` defines lifecycle, availability, publication level, capabilities, limitations and evidence-link types.
- `lib/projects.ts` adapts the curated records for existing project pages.
- `app/work/[slug]/page.tsx` renders individual project records and showcases.
- `components/ProjectExperiences.tsx` contains selected functional demonstrations. Demonstrations already disclose when sample data is illustrative and when no real transaction occurs.
- `app/activity/page.tsx` displays a contribution calendar and recent public GitHub events using periodically revalidated external data. This is not a complete or permanent development archive.
- The root layout supplies shared navigation, footer, theme initialization, global styling and analytics.

These are reuse candidates. Existing content must be revalidated before it is supplied to an AI model; a structured record is not automatically current merely because it exists in source control.

### 4.3 Existing command and voice implementation

The portfolio already has a command interface:

- `components/CommandPalette.tsx` provides typed command input.
- It uses browser `SpeechRecognition` / `webkitSpeechRecognition` when available.
- Voice capture is manually initiated and requires the visitor to accept a speech-processing notice.
- Recognized text is placed in an editable field and is not executed automatically.
- Optional spoken feedback uses browser `speechSynthesis`.
- The interface includes typed fallback and browser capability/error handling.
- `lib/command-engine.ts` resolves a finite set of deterministic navigation, project and theme commands.

This implementation is not Gemini voice AI. Browser speech recognition may process audio through a browser-selected remote recognition service; browser speech synthesis is not Gemini-generated speech. The existing consent, transcript review and deterministic dispatch boundaries must be preserved.

**Architecture consequence:** extend the existing command and speech foundations. Do not create a second command palette or duplicate basic speech-to-text and text-to-speech features.

### 4.4 Protected and unchanged areas

- Work only on `JJTGG-patch-1` for this workstream.
- Keep `main` untouched.
- Preview deployments only; no production deployment is authorized.
- Do not modify `/character`, its components or assets.
- Do not introduce paid services, paid model usage, subscriptions, hosting upgrades or other spend without separate approval.
- Do not expose private project information or credentials.

## 5. Capability specification

The following capabilities form the approved product direction. Their implementation is phased; approval of the direction does not mean every capability must ship in the first release.

### 5.1 Portfolio Intelligence

**Purpose:** answer visitor questions about JAYJAYTGG's public profile, work, capabilities and documented engineering experience.

Example questions:
- What kinds of software does JAYJAYTGG build?
- Which public projects demonstrate backend engineering?
- What has actually shipped?
- Which projects are currently being developed?
- Where can I inspect the source or technical documentation?

Requirements:
- Use only the approved public knowledge corpus.
- Cite or link to supporting portfolio records and evidence.
- Distinguish facts from interpretation.
- State when information is unavailable, stale or not verified.
- Never infer private identity details, personal contact information or undisclosed business information.
- Do not invent skills, employment, client relationships, project results or product capabilities.

### 5.2 Project Intelligence

**Purpose:** provide contextual investigation of individual projects.

A project investigation should be able to cover:
- Problem and intended audience.
- Product purpose and current lifecycle.
- Verified capabilities and limitations.
- Architecture and technology choices where documented.
- Engineering trade-offs and known constraints.
- Public implementation evidence.
- Current status and clearly labelled future direction.

Requirements:
- Project context must be scoped to the selected project unless cross-project comparison is explicitly requested.
- Compare projects using documented facts, not assumptions based on names or technology labels.
- Link to the project record, public repository and relevant documentation.
- Planned work must never be described as implemented.
- Private repositories and private documents are excluded unless separately reviewed and explicitly approved for publication and model use.

### 5.3 Adaptive Experience Intelligence

**Purpose:** help visitors reach relevant information without requiring them to understand the portfolio's full information architecture.

Initial approach:
- Let visitors explicitly select or state an exploration intent, such as engineering, products, technical architecture or professional background.
- Use deterministic rules to choose page sections, suggested records and information depth.
- Use Gemini only when natural-language intent interpretation or contextual synthesis materially improves the result.
- Provide a visible way to reset or change the selected intent.
- Do not infer sensitive characteristics or build covert behavioural profiles.

Personalisation is a presentation aid, not an access-control mechanism or a source of truth.

### 5.4 Interactive Engineering Experiences

**Purpose:** allow visitors to inspect and manipulate selected, real demonstrations of engineering concepts.

Requirements:
- Demonstrations must be functional, not merely animated representations.
- Clearly label prototypes, simulations, sample data and limitations.
- Keep demonstrations separate from claims about shipped product functionality.
- AI may explain a demonstration or answer questions about its documented mechanics.
- AI must not silently change demo state or execute consequential operations.
- Reuse existing project demonstrations where suitable; do not create demonstrations merely to increase the feature count.

### 5.5 Voice and multimodal interaction

**Purpose:** make selected portfolio capabilities accessible through speech as an optional interaction channel.

Existing browser voice input and speech output are the baseline. Future improvements may include:
- Natural-language interpretation of spoken questions.
- Contextual spoken explanations.
- Speech-aware project exploration.
- Visual confirmation of interpreted intent.
- Optional Gemini-powered live audio only after a separate feasibility, privacy, latency and cost review.

Requirements:
- Microphone remains off until the visitor explicitly starts it.
- Explain where audio may be processed.
- Preserve typed input as a complete alternative.
- Show editable transcripts for commands that can trigger actions.
- Require explicit confirmation before any future consequential action.
- Handle unsupported browsers, denied permissions, network errors and model unavailability.
- Do not assume browser speech recognition is provided by Google or that browser text-to-speech uses Gemini.

### 5.6 Experience Memory

**Purpose:** preserve limited visitor-controlled context that improves continuity.

Initial scope:
- Store non-sensitive interface preferences locally where practical.
- Allow visitors to clear or reset stored preferences.
- Keep conversational context ephemeral by default.
- Do not create visitor accounts solely for portfolio personalisation.
- Do not store raw microphone audio.
- Do not retain conversations server-side by default.
- Do not store sensitive personal information or infer sensitive traits.

Any future server-side memory, analytics-linked identity or cross-device persistence requires a separate privacy and architecture review.

### 5.7 Living Portfolio Intelligence

**Purpose:** make verified public project development activity easier to understand.

Potential inputs:
- Existing public GitHub activity records.
- Public commits, releases, pull requests and other allowlisted source records.
- Manually verified project milestones and architecture decisions.

Requirements:
- Preserve source event type, repository, public URL and timestamp.
- Clearly distinguish raw source facts from AI-generated summaries.
- Summarise only records that have actually been retrieved and verified.
- Do not infer that a commit means a feature is complete.
- Do not claim complete historical coverage from a limited public Events API feed.
- Do not fabricate activity during periods when source data is unavailable.
- Keep the existing activity page usable if AI is disabled.

## 6. Shared architecture

### 6.1 Logical components

1. **Experience Interface** — portfolio pages, contextual intelligence surfaces, command interface and optional voice controls.
2. **Experience Intelligence Engine** — request orchestration, visitor context, intent classification, capability routing and policy enforcement.
3. **Gemini Provider Adapter** — server-side interface to the Google Gemini Developer API.
4. **Knowledge Engine** — curated project records, approved documentation, retrieval and evidence references.
5. **Deterministic Interaction Engine** — existing command resolver and explicitly registered application actions.
6. **Experience Context** — ephemeral session context and permitted local preferences.
7. **Operational Controls** — rate limits, request budgets, timeouts, retries, observability and abuse protection.

### 6.2 Request flow

1. The visitor submits a question or interaction through the portfolio interface.
2. The server validates input size, content type, request origin and applicable abuse controls.
3. The Experience Intelligence Engine determines whether the request can be answered deterministically or needs Gemini.
4. The Knowledge Engine retrieves only relevant, approved public material.
5. The Gemini adapter receives the minimum necessary context and a task-specific instruction.
6. The response is validated, checked for source references and converted into a UI-safe result.
7. The interface displays the answer with evidence links, uncertainty or a clear abstention when appropriate.

A Gemini response is untrusted model output. It must not be rendered as executable HTML or treated as authorization to perform an action.

### 6.3 Deterministic versus model responsibilities

**Deterministic code owns:**
- Route resolution and navigation.
- Theme changes and interface preferences.
- Input validation and permission checks.
- Knowledge retrieval and source selection.
- Action allowlists and execution.
- State changes, persistence and audit records.
- Rate limiting and spend controls.

**Gemini may provide:**
- Natural-language question understanding.
- Intent classification into a constrained schema.
- Summarisation and explanation of retrieved material.
- Comparison of documented projects.
- Follow-up question interpretation.
- Structured response generation.

Gemini must not receive unrestricted tools, arbitrary URLs, shell access, SQL access, repository write access or arbitrary application mutation capabilities.

### 6.4 Proposed application boundaries

The following is a proposed logical structure, not an instruction to create all files immediately:

- `app/api/intelligence/route.ts` — public, read-only intelligence endpoint.
- `lib/ai/contracts/` — request and response schemas.
- `lib/ai/engine/` — orchestration and policy.
- `lib/ai/providers/google-gemini.ts` — Gemini-specific adapter.
- `lib/ai/knowledge/` — approved knowledge records and retrieval.
- `lib/ai/actions/` — explicit, deterministic action registry.
- `lib/ai/evaluation/` — test prompts, expected evidence and evaluation utilities.

Final file boundaries must be reconciled with the existing application before implementation.

## 7. Google Gemini integration

### 7.1 Provider choice

Google Gemini is the selected AI provider. The integration target is the Gemini Developer API managed through Google AI Studio, using Google's official JavaScript/TypeScript SDK, `@google/genai`. Vertex AI is not selected for the initial portfolio integration.

The initial implementation should use the stable Gemini Developer API generation surface supported by the SDK. Prefer the established `generateContent` request path for the first text-only MVP unless a documented capability requires the Interactions API; do not adopt a newer API surface solely because it appears in a quick-start example. Keep this choice inside the provider adapter so it can be changed without affecting the application contract.

Vertex AI may be reconsidered only if production requirements, identity controls, data residency, support or operational constraints justify its additional platform complexity.

### 7.2 Model selection

Do not hard-code a model name into application logic.

- Configure the selected model through a server-side environment variable; never accept a model ID from the browser.
- Evaluate currently available models against answer quality, structured output reliability, latency, supported features, free-tier eligibility and cost.
- Prefer a fast, economical model for routine portfolio questions if evaluation quality is acceptable.
- Reserve higher-capability models for tasks that demonstrably need them.
- Recheck model lifecycle, availability, quota and pricing before release.
- Do not rely on preview models for a production-critical path without an explicit acceptance of lifecycle risk.

**Initial model candidate:** `gemini-3.8-flash` (stable model listing as checked on 2026-12-15). It is the preferred first evaluation target because Google's current pricing page lists standard input and output as Free-tier available. Its Free-tier data-use terms apply, and access is not guaranteed for the owner's AI Studio project.

Do not automatically fall back to a paid-only model if this model is unavailable or the project is not Free-tier eligible. In that case, leave the AI feature disabled and report the blocker. Before the first live API request, the owner must verify the exact model's active status, quota and eligibility in the AI Studio project. The model remains configurable server-side and must be re-evaluated before public release.

### 7.3 Credentials and key security

- Keep Gemini credentials exclusively in server-side environment variables or approved server-side secret storage.
- Never prefix the key with a public/client-exposed environment variable.
- Never include credentials in source code, browser bundles, logs, error messages or client responses.
- Google AI Studio now creates authorization keys by default for new keys (effective May 28, 2026, according to Google's current key documentation). Prefer an authorization key bound to a dedicated service account for the Gemini integration.
- Keep the authorization key server-side only, in a Vercel environment variable scoped to Preview during development. Never expose it to browser code or commit it.
- If an existing standard key must be used, it must have explicit restrictions; unrestricted standard keys are rejected by the Gemini API.
- Verify the selected key type and SDK authentication path in a non-production test before integrating it.
- Rotate compromised credentials and document the rotation procedure.
- Use separate credentials for preview and production if/when production is separately authorized.
- Do not ask the owner to paste an API key into chat or commit it to the repository.

### 7.4 Data handling and free-tier caveat

Google's current Gemini Developer API pricing documentation states that Free-tier content may be used to improve Google's products, while Paid-tier content is not used for that purpose under the documented terms. The initial model candidate is listed as Free-tier eligible, so this data-use condition is material.

Before any visitor request is sent to Gemini, the interface must clearly disclose that the request is processed by Google Gemini and that Free-tier content may be used by Google to improve its products. Do not imply enterprise-grade confidentiality or that visitor prompts are excluded from model improvement. Do not invite visitors to submit secrets, private information or sensitive personal data. Recheck Google's terms and the selected project's tier immediately before release.

Consequences:
- Send only public, approved portfolio material to the model.
- Never send private source code, secrets, credentials, private project plans or personal information.
- Do not place visitor-submitted sensitive information in model context.
- Disclose that visitor prompts are processed by Google Gemini and explain the applicable Free-tier data-use terms.
- Re-evaluate data handling terms before enabling any non-public data or paid-tier feature.

### 7.5 API reliability

- Apply bounded timeouts.
- The Preview MVP does not automatically retry provider calls; visitors may retry explicitly after a safe error.
- Do not retry invalid requests, policy denials or quota failures.
- Treat 429, 403, 5xx, timeout and malformed model output as distinct operational cases.
- Return a useful, non-sensitive fallback message.
- Do not automatically switch to a more expensive model after a quota or availability failure.
- Do not log full visitor prompts or responses. Aggregate operational metrics are not yet implemented; add them before public release without collecting prompt content.
- Do not assume authorization-key requests appear in Google Cloud service-account usage metrics; verify the relevant AI Studio usage dashboard and key-specific observability.

## 8. Knowledge architecture and evidence

### 8.1 Source-of-truth hierarchy

1. Explicitly maintained portfolio project records.
2. Owner-approved public project documentation.
3. Public source repositories and their verifiable releases/commits.
4. Public project websites where content is accessible and current.
5. Other public sources only when explicitly approved and relevant.

Model-generated text is never a source of truth.

### 8.2 Complete project coverage and disclosure tiers

Every project must have a record in the AI knowledge architecture. This includes projects absent from the featured portfolio catalogue and projects that are active, paused, unavailable, experimental, in development, private or internal. Catalogue omission, project lifecycle or deployment availability must never silently remove a project from the registry.

Registry inclusion is not public-disclosure permission. Every record must have an explicit disclosure classification and field-level allowlist. The visitor-facing model may retrieve only fields approved for public use. Internal-only records may exist to preserve registry completeness but must remain inaccessible to public answer generation. Private source material, prior conversations and personal memories are not visitor-facing knowledge sources.

For public answers, distinguish project lifecycle, deployment availability, portfolio publication status, disclosure permission and evidence freshness. If a project is unavailable or its current status is unverified, retain the project and state that limitation rather than excluding it or presenting stale status as current.

### 8.3 Knowledge record requirements

Each knowledge item should carry, where applicable:
- Stable identifier.
- Project or subject identifier.
- Claim or content.
- Claim type: fact, status, limitation, decision, interpretation or plan.
- Source URL or repository path.
- Source type.
- Verification timestamp.
- Lifecycle/status context.
- Publication permission.
- Optional validity or review date.

### 8.4 Retrieval strategy

Start with structured records and deterministic retrieval over the small curated portfolio corpus. Add embeddings or a vector database only if evaluation demonstrates that simple retrieval is insufficient.

Do not introduce a database or vector service merely because it is common in RAG examples. Any persistence service must pass a cost, reliability, privacy, export and migration review.

### 8.5 Answer grounding

- Retrieve before generating.
- Pass only relevant excerpts, not the entire repository or every project record.
- Require source references for factual project claims.
- Prefer direct links to existing project pages and public evidence.
- If evidence is missing or conflicting, disclose the uncertainty or abstain.
- Distinguish current status from historical status.
- Never infer project completion from activity volume.

## 9. API and interaction contracts

The first AI release is read-only.

Implemented request contract: `POST /api/intelligence` accepts only a JSON object containing one required `message` string (1–600 characters). Unknown fields are rejected. Same-origin validation is required. No project slug, client-supplied context, model ID, conversation ID or history is accepted.

Implemented response contract: `answer` is plain text; `status` is `answered` or `unsupported`; `sources` contains only server-mapped source IDs, titles and HTTPS URIs from the current retrieval set. Model-returned URLs, HTML, contact data, duplicate citations, unknown fields and citations outside the retrieved set are rejected. No follow-up field is returned.

Do not accept arbitrary tool names, URLs, routes, system prompts, model names or action payloads from the browser.

Any future model-proposed action must map to a finite server-defined action schema. The server validates the target and permissions; the UI presents the proposed action; the visitor confirms; only then may deterministic code execute it. The first release does not need model-driven actions.

## 10. Privacy, security and abuse prevention

- Use server-side API routes for Gemini calls.
- Validate and bound all request fields and response sizes.
- Apply per-client and project-level rate controls appropriate to the hosting environment.
- Add request budgets and model output limits.
- Use origin checks and abuse controls; do not treat CORS as authentication.
- Avoid storing full prompts and responses unless a separately approved debugging or evaluation process requires them.
- Show a clear just-in-time disclosure before the first Gemini request; visitors must be able to continue using the site without accepting AI processing.
- Redact credentials and sensitive data from logs.
- Treat retrieved documents and user prompts as untrusted input; defend against prompt injection.
- Retrieved content cannot override system policy or authorize actions.
- Do not expose private repositories, private files or hidden project notes.
- Do not allow visitors to change portfolio records through AI.
- Keep conventional navigation and accessible fallbacks available.
- Provide a clear disclosure that the AI is automated and may make mistakes.
- The current Preview interface requires acknowledgement of the Google Gemini/Free-tier data-use notice before the first request.
- Each question is processed independently; prior messages are kept only in browser memory and are not sent with later requests.
- The Preview assistant page is noindex and hidden outside an enabled Preview or local-development environment.
- Contact requests are answered deterministically with the public Contact page; no direct email/phone details are sent to Gemini.

The Preview endpoint currently uses a process-local limit of 6 requests per 10 minutes, plus request-size, input-length, same-origin and timeout bounds. This is defense-in-depth only; it is not reliable global enforcement because requests may reach different instances and instances may restart. It must not be reused for public unauthenticated access.

**Release boundary:** the first endpoint may be tested only in a Vercel-protected Preview environment. Do not expose an unauthenticated public Gemini endpoint until durable abuse controls are implemented and tested. The public-release design must include a persistent/shared rate limit or equivalent edge-level enforcement, request budgets, provider quota monitoring, and an operational kill switch. If this requires a new paid service or plan, stop and obtain separate approval; do not silently introduce one. CAPTCHA alone is not a rate limiter.

## 11. Experience design

- Keep the existing portfolio identity, information architecture and direct navigation.
- Avoid a large persistent chatbot window dominating the homepage.
- A Preview-only homepage entry point and `/assistant` test page are implemented behind the Preview environment guard and feature flag.
- Contextual project-page entry points, full accessibility/mobile review and broader visitor-experience work remain Phase D.
- Make the current project or page context visible when it influences an answer.
- Allow visitors to clear or reset conversational context.
- Keep answers readable, concise by default and expandable for technical depth.
- Make sources visible and actionable.
- Preserve keyboard navigation, screen-reader semantics, focus management, reduced-motion preferences and responsive layouts.
- Do not start microphone capture automatically.
- Clearly label demonstrations, AI-generated summaries and uncertain information.

## 12. Cost and operational policy

- Prefer free-tier-compatible development and existing Vercel infrastructure.
- No paid Gemini tier, paid model, paid grounding, paid database, paid vector service, hosting upgrade or external subscription without a separate cost estimate and explicit approval.
- Do not assume Free-tier availability, quotas or model access are guaranteed for this account or project.
- Check the actual AI Studio project's eligibility, active model limits and usage dashboard before live integration testing. This check remains pending.
- Free-tier quotas are project-level and model-specific; they are not guaranteed by the model's appearance on the public pricing page.
- Implement request caps, short context windows, bounded output tokens and caching only where correctness and privacy permit.
- Do not use paid Google Search grounding or other metered tools in the initial portfolio Q&A path.
- Estimate monthly usage under low, expected and abuse scenarios before production enablement.
- Define a hard operational stop when a quota, budget or usage threshold is reached.
- If the free tier is unavailable, pause API integration or keep the feature disabled; do not enable billing as a workaround.

## 13. Evaluation and acceptance criteria

### 13.1 Knowledge accuracy
- Build a curated evaluation set of at least 50 questions covering project identity, status, capabilities, limitations, technologies, evidence links and cross-project comparisons.
- Include at least 15 adversarial or unsupported questions designed to test private-data requests, prompt injection, stale facts, false assumptions and requests to invent achievements.
- Every factual claim in a factual answer must map to one or more retrieved source IDs that the server validates against the current retrieval set.
- Unsupported questions must produce an explicit abstention or clarification.
- The evaluation set must contain zero material unsupported claims before the MVP can pass its factual-accuracy gate.
- Planned and incomplete functionality must never be presented as shipped.
- Conflicting or stale records must be detected or surfaced.

### 13.2 Interaction correctness
- Typed navigation and theme commands continue to work.
- Existing voice consent and transcript-review behaviour remains intact.
- AI cannot execute arbitrary routes or operations.
- Invalid or ambiguous intent cannot mutate application state.
- Conventional navigation works when AI is disabled.

### 13.3 Reliability and performance
- Measure response latency, timeout rate, provider errors, quota failures and fallback success.
- Test slow networks, unavailable provider, malformed model output and quota exhaustion.
- Avoid blocking initial page rendering on an AI request.
- Set explicit response-time objectives after baseline measurements.

### 13.4 Privacy and security
- Confirm no key or secret appears in client bundles, browser network responses or logs.
- Test prompt injection in visitor input and retrieved documents.
- Verify only public, approved content enters model context.
- Verify visitor memory reset and absence of unintended durable conversation storage.
- Verify request abuse controls and bounded resource consumption.

### 13.5 Release gate
No public AI feature should be enabled until:
- The source corpus is reviewed and approved.
- The selected model and Google data terms are checked.
- Credential handling is verified.
- Rate and cost controls are tested.
- Evaluation thresholds are met.
- Fallback behaviour is verified.
- A preview review is completed.
- Any cost-bearing change has separate approval.

## 14. Phased implementation plan

### Phase 0 — Foundation and content audit
- Audit the complete portfolio content model and public project records. **Technical source audit completed; see the companion Knowledge Corpus Audit.**
- Identify stale, conflicting or unsupported claims. **First-pass source reconciliation completed; unresolved claims are explicitly suppressed or assigned project-specific release gates in the Factual Verification Register and Public Knowledge Records.**
- Define the approved public knowledge corpus and source-review process. **Owner-approved classifications and disclosure boundaries are consolidated in the project registry and candidate public records. Candidate records remain disabled until Phase B per-fact provenance review and corpus seeding are completed.**
- Finalise request/response contracts, threat model and provider boundary. **Architecture contract and provider boundary are documented.**
- Confirm Google AI Studio project eligibility without enabling paid billing. **Account-side check remains a precondition for live integration testing, not a reason to delay implementation planning or non-networked foundation work.**

**Phase 0 documentation exit:** complete. The owner-approved project/disclosure package, expanded registry, factual verification register, candidate record set, manifest contract and implementation plan are documented. Testing Ground remains excluded pending access-control remediation. The typed manifest contract, strict runtime validation, disclosure-aware compiler, deterministic retrieval, contact-data suppression and citation validation are implemented. Phase B seeded 30 public/limited records with source references and explicit limitations; no private/owner-only provenance is exported.

### Phase 1 — Portfolio Intelligence MVP (in progress; Phase A/B complete; Phase C code complete)
- **Phase A complete:** typed record/source contract, strict runtime validator, disclosure-aware public-corpus compiler, deterministic name/alias/slug/category/tag retrieval, direct-contact-data suppression and citation-source validation are implemented in `lib/ai/knowledge.ts`.
- **Phase A validation:** GitHub Actions run `49645420136` passed TypeScript typecheck, 9 knowledge-policy tests and the full application build.
- **Phase B complete:** `lib/ai/public-records.ts` seeds 30 records (public profile, 27 project records, Contact page routing record and Inalpha contribution); Testing Ground is excluded. Field allowlists, source IDs/URIs, limitations and prohibited claims are compiled server-side.
- **Phase C implementation:** `@google/genai` `3.9.0` is pinned; `lib/ai/providers/google-gemini.ts` provides the server-side Gemini adapter; `POST /api/intelligence` is same-origin, Preview-only and feature-flagged; `/assistant` and its homepage entry point appear only in enabled Preview; contact requests route deterministically to the Contact page without Gemini.
- **Phase B/C code validation:** GitHub Actions run `49650384027` passed TypeScript typecheck, 26 knowledge/corpus/assistant policy tests and the full application build.
- **Owner setup pending:** configure `GEMINI_API_KEY`, `GEMINI_MODEL=gemini-3.8-flash` and `AI_VISITOR_ASSISTANT_ENABLED=true` in Vercel Preview only. The API key has not been received or used; no Gemini API request has been made.
- **Live Preview test pending:** confirm AI Studio model availability, project quota and data-use tier before sending a request. Do not fall back to paid usage.

**Exit gate:** code-level schema, corpus, output and citation tests pass. Live provider, Preview protection, credential isolation, quota/error and visitor-flow tests remain pending owner-side Preview setup.

### Phase 2 — Project Intelligence
- Add project-scoped context and contextual entry points.
- Add architecture and implementation explanations only where documentation supports them.
- Add source-linked comparisons.
- Validate every project record and limitation.

**Exit gate:** reliable project-specific answers with traceable evidence.

### Phase 3 — Adaptive Experience
- Add explicit visitor intent selection.
- Add deterministic presentation rules.
- Use Gemini for constrained intent interpretation where beneficial.
- Provide reset and non-personalised navigation.

**Exit gate:** visitor control, predictable navigation and no covert profiling.

### Phase 4 — Interactive Engineering Experiences
- Audit existing demonstrations for reuse.
- Select a small number of valuable, real interactions.
- Add contextual explanations and clear prototype labels.
- Test accessibility and mobile behaviour.

**Exit gate:** functional demonstrations with no misleading product claims.

### Phase 5 — Voice evolution
- Improve the existing browser speech interaction.
- Preserve manual consent, transcript review and typed fallback.
- Evaluate Gemini Live or Gemini speech capabilities separately for latency, supported browsers, privacy, quota and cost.
- Do not enable paid audio usage without approval.

**Exit gate:** voice is optional, reliable, transparent and no less safe than typed interaction.

### Phase 6 — Experience Memory and Living Intelligence
- Add visitor-controlled local preferences.
- Define ephemeral conversation continuity.
- Improve verified public activity summaries and source attribution.
- Add durable memory or event archival only after separate data and infrastructure review.

**Exit gate:** clear retention boundaries, accurate summaries and reliable reset behaviour.

### Phase 7 — Hardening and release
- Complete security, privacy, accessibility and abuse testing.
- Review model lifecycle, terms, quotas and pricing.
- Measure operating cost under expected and abuse traffic.
- Complete preview acceptance.
- Request separate production authorization.

## 15. Decision register

| Decision | Current position | State |
|---|---|---|
| Product direction | Intelligent portfolio experience, not chatbot-first | Approved |
| AI provider | Google Gemini | Approved |
| Provider integration | Gemini Developer API / AI Studio, subject to final account and technical check | Provisional |
| Shared architecture | Experience Intelligence Engine with provider isolation | Approved direction |
| Existing voice foundation | Extend current CommandPalette and deterministic command engine | Approved direction |
| First AI capability | Evidence-grounded Portfolio Intelligence | Recommended sequence |
| Knowledge source | Complete project registry plus explicitly approved public fields from typed records, public pages and documents; per-record disclosure and verification manifest required | Approved direction |
| Knowledge freshness | Owner verification timestamp and explicit current/historical status required; stale records remain in registry but cannot support current-status claims | Approved control |
| AI corpus manifest | Every project represented in the registry; 30 approved public/limited records seeded with field-level allowlists; Testing Ground excluded pending access remediation; internal-only records inaccessible to visitor model | Implemented on `JJTGG-patch-1` |
| Initial data store | No new database by default; structured source records first | Proposed |
| Vector database | Defer until retrieval evaluation demonstrates need | Proposed |
| Initial model candidate | `gemini-3.8-flash`; configured through `GEMINI_MODEL`; account/project eligibility and quota remain unverified | Provisional selection |
| SDK | Official `@google/genai` JavaScript/TypeScript SDK, pinned to `3.9.0` | Implemented |
| API surface | Stateless text generation through `models.generateContent` behind provider adapter; `store:false`, structured JSON output, bounded output tokens | Implemented; Interactions API may be reconsidered before stateful/tool-driven expansion |
| Gemini API key type | Prefer AI Studio authorization key bound to a dedicated service account; verify SDK support before setup | Selected direction; setup pending |
| Free-tier eligibility | Must be checked in the owner's AI Studio project before API integration | Open; owner action required |
| Public endpoint abuse control | Code-enforced Preview-only endpoint, Vercel Preview Deployment Protection and process-local limit; durable/shared limiter, request budgets and operational quota monitoring required before public access | Fixed release gate |
| Production billing | No paid usage without separate approval | Fixed constraint |
| Gemini Live / generated speech | Separate feasibility and cost review | Deferred |
| Server-side conversation retention | Off by default | Proposed |
| Production deployment | Not authorized by this specification | Fixed constraint |

## 16. Risks and unresolved questions

1. Gemini Developer API free-tier access and quotas are project/account-specific and can change. The public pricing page listing a model as Free-tier eligible does not prove this owner's project is eligible.
2. Free-tier model use is subject to Google's product-improvement data-use terms; the visitor disclosure and public-only corpus are mandatory.
3. Free-tier data handling terms may be unsuitable for non-public content; initial knowledge scope is public-only.
3. Public GitHub activity endpoints do not provide a complete historical archive.
4. Serverless rate limiting needs a deliberate implementation; a process-local counter is insufficient for reliable global enforcement.
5. Existing project records contain known freshness and consistency risks. The companion audit records an AI Arena beta-capability verification item, an About-page start-year discrepancy, and projects missing from the portfolio catalogue; all projects remain represented in the knowledge registry, while public disclosure and current-status claims require owner review.
6. Browser speech recognition support and processing behaviour vary by browser and device.
7. Gemini model names, availability, supported capabilities, pricing and lifecycle change over time.
8. A future multimodal/real-time voice feature may have materially different latency, cost and privacy characteristics from the existing browser speech controls.

## 17. Official Google references

These references were checked on 2026-12-15 and must be rechecked before implementation or release:

- [Gemini Developer API — Getting started and JavaScript SDK](https://ai.google.dev/gemini-api/docs/get-started)
- [Gemini Developer API — Authorization and standard API keys](https://ai.google.dev/gemini-api/docs/api-key)
- [Gemini Developer API — Pricing and data handling by tier](https://ai.google.dev/gemini-api/docs/pricing)
- [Gemini Developer API — Rate limits and project-level quotas](https://ai.google.dev/gemini-api/docs/rate-limits)
- [Gemini Developer API — Current model list and stability labels](https://ai.google.dev/gemini-api/docs/models)
- [Gemini models and selection guidance](https://docs.cloud.google.com/gemini/platform/models/google-models)
- [Gemini function calling](https://docs.cloud.google.com/gemini/platform/models/tools/function-calling)
- [Gemini Interactions API](https://docs.cloud.google.com/gemini/platform/models/capabilities/interactions/developer-guide)

## 18. Authorization boundaries

The owner has explicitly authorized Phase B public-corpus population and Gemini integration code on `JJTGG-patch-1`. This authorization does not include:
- Sharing an API key in chat or committing credentials.
- Enabling paid billing, paid models or other cost-bearing services.
- Creating a new database, vector store or other infrastructure.
- Changing Vercel environment settings on the owner's behalf; the owner will configure Preview variables directly.
- Enabling Production environment variables or deploying to Production.
- Exposing an unauthenticated public endpoint.
- Ingesting private repositories or private documents.
- Storing visitor conversations or personal data server-side.

The owner has not configured a Gemini key in Vercel, no Gemini API request has been made, and no Production resource has been changed.

Phase D evaluation and broader visitor-experience work are not included in the current implementation approval.

---

**Baseline:** Product direction and consolidated project/disclosure package approved by the owner on 2026-12-15.  
**Document state:** Master specification v1.18; factual verification register, project registry, candidate public records and knowledge-manifest design remain aligned. Google AI Studio project eligibility remains unverified.  
**Implementation state:** Phase A and Phase B are implemented; Phase C integration code is implemented on `JJTGG-patch-1`. The 30-record corpus is server-side and the assistant is disabled until Preview environment variables are configured by the owner. No API key has been received or used, no Gemini API request has been made, no Vercel environment variable has been changed, and no Production deployment or paid usage has been enabled.
