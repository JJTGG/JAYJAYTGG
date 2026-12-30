# JAYJAYTGG AI — Protected Preview Setup

**Version:** 1.0  
**Status:** Integration code is implemented; Gemini credentials and account eligibility remain pending owner-side setup  
**Date:** 2026-12-15  
**Repository:** \`JJTGG/JAYJAYTGG\`  
**Branch:** \`JJTGG-patch-1\`

## 1. Purpose

This document describes the owner-side setup required to run the portfolio assistant in a protected Vercel Preview deployment. It does not authorize production activation, paid usage or changes to hosting plans.

The assistant is intentionally disabled unless all Preview environment variables are present.

## 2. Required Preview environment variables

Configure these variables in the Vercel project for the **Preview** environment only:

| Variable | Value | Secret? | Purpose |
|---|---|---:|---|
| \`GEMINI_API_KEY\` | The Google AI Studio API key created for this project | Yes | Server-side authentication to Gemini |
| \`GEMINI_MODEL\` | \`gemini-3.8-flash\` after confirming availability for this key/project | No | Server-controlled model selection |
| \`AI_VISITOR_ASSISTANT_ENABLED\` | \`true\` | No | Enables the protected Preview page and endpoint |

Do not add these values to the Production environment. Do not prefix them with \`NEXT_PUBLIC_\`.

The server reads the key only in \`app/api/intelligence/route.ts\` and the provider adapter. It is not imported into the browser bundle.

## 3. Key creation and handling

1. Create or select a Google AI Studio project intended for this integration.
2. Prefer an AI Studio Authorization key bound to a dedicated service account, consistent with the project's credential policy.
3. Confirm that the key is enabled for the Gemini Developer API and that the selected model is available to the project.
4. Review the project's actual Free-tier eligibility, quotas and data-use terms before testing.
5. Copy the key directly into the Vercel Preview environment variable field. Do not send it in ChatGPT, email, GitHub issues, source code, screenshots or committed \`.env\` files.
6. Do not enable billing or select paid usage as a workaround for a Free-tier quota or eligibility failure.

If a key is exposed, revoke it in Google AI Studio and replace it.

## 4. Preview protection

The assistant page and endpoint are restricted in code to:
- Vercel Preview deployments; or
- local development with the explicit enable flag.

Production requests receive a not-found response even if the feature flag is accidentally present.

The Vercel project currently has Preview Deployment Protection enabled for non-custom-domain deployment URLs. Keep the assistant on the protected Vercel Preview URL; do not attach a custom domain to this Preview workflow.

The endpoint also applies:
- same-origin request validation;
- JSON-only requests;
- a 600-character question limit and 4 KiB body limit;
- email/phone input rejection;
- a process-local limit of 6 requests per 10 minutes;
- a 15-second provider timeout;
- bounded retrieval and output;
- no prompt or response logging by the application;
- no server-side conversation history.

The process-local rate limit is acceptable only for the protected Preview test. It is not a production abuse-control design.

## 5. Visitor disclosure

Before the first question can be submitted, the Preview interface requires the visitor to acknowledge that:
- their question and selected public portfolio excerpts are sent to Google Gemini;
- Google AI Studio Free-tier content may be used by Google to improve its products;
- secrets, direct contact details and sensitive personal information must not be submitted.

If the selected project uses a different tier, update the disclosure to accurately match the applicable data-use terms before inviting visitors to test it.

The Contact page route is deterministic and does not call Gemini or send a visitor's contact question to Google.

## 6. First live checks after configuration

After setting the Preview variables, trigger a fresh Preview deployment. Then verify:

1. The \`/assistant\` page is visible only on the protected Preview deployment.
2. \`POST /api/intelligence\` is unavailable in Production.
3. “What is Meayu?” returns a concise answer with a Meayu source link.
4. “What can you tell me about Hello World?” returns only supported learning-site facts and limitations.
5. A question about private architecture or unverified project status is declined or bounded to approved public facts.
6. A contact request routes to the public Contact page without a Gemini call.
7. Missing credentials, provider errors and quota exhaustion produce safe errors without exposing key material.
8. The browser bundle and network responses never contain the API key.

Do not widen access or move to Production as part of these checks.

## 7. Release boundary

A successful Preview integration test does not authorize public release. Public unauthenticated use remains blocked until durable/shared rate limiting, request budgets, quota monitoring, an operational kill switch, evaluation thresholds, privacy/security review and separate production approval.
