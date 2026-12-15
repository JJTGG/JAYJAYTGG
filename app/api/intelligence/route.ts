import { createHash } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  getRetrievedSourceIds,
  retrievePublicKnowledge
} from "../../../lib/ai/knowledge";
import { publicKnowledgeCorpus } from "../../../lib/ai/public-records";
import {
  containsSensitiveContactData,
  parseGroundedAnswer
} from "../../../lib/ai/assistant";
import { generateGeminiAnswer } from "../../../lib/ai/providers/google-gemini";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 6;
const MAX_BODY_BYTES = 4096;
const MAX_MESSAGE_LENGTH = 600;
const rateLimits = new Map<string, { count: number; resetAt: number }>();

function jsonError(status: number, error: string) {
  return NextResponse.json({ status: "unavailable", error }, { status });
}

function isPreviewOrLocalDevelopment(): boolean {
  if (process.env.VERCEL_ENV === "preview") return true;
  return process.env.NODE_ENV === "development" && !process.env.VERCEL_ENV;
}

function isSameOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;

  try {
    return new URL(origin).origin === request.nextUrl.origin;
  } catch {
    return false;
  }
}

function takeRateLimit(request: NextRequest): boolean {
  const forwardedFor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const clientAddress = forwardedFor || request.headers.get("x-real-ip") || "unknown";
  const key = createHash("sha256").update(clientAddress).digest("hex");
  const now = Date.now();

  for (const [entryKey, entry] of rateLimits) {
    if (entry.resetAt <= now) rateLimits.delete(entryKey);
  }

  while (rateLimits.size >= 500 && !rateLimits.has(key)) {
    const oldestKey = rateLimits.keys().next().value;
    if (!oldestKey) break;
    rateLimits.delete(oldestKey);
  }

  const current = rateLimits.get(key);
  if (!current || current.resetAt <= now) {
    rateLimits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (current.count >= MAX_REQUESTS_PER_WINDOW) return false;

  current.count += 1;
  rateLimits.set(key, current);
  return true;
}

export async function POST(request: NextRequest) {
  if (!isPreviewOrLocalDevelopment() || process.env.AI_VISITOR_ASSISTANT_ENABLED !== "true") {
    return new NextResponse(null, { status: 404 });
  }

  if (!isSameOrigin(request)) {
    return jsonError(403, "This request is not allowed.");
  }

  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
    return jsonError(415, "Send a JSON request.");
  }

  if (!takeRateLimit(request)) {
    return jsonError(429, "The preview assistant request limit has been reached. Try again later.");
  }

  const rawBody = await request.text();
  if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
    return jsonError(413, "The request is too large.");
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return jsonError(400, "The request body is not valid JSON.");
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return jsonError(400, "The request body must be an object.");
  }

  const input = body as Record<string, unknown>;
  if (Object.keys(input).some((key) => key !== "message")) {
    return jsonError(400, "The request contains unsupported fields.");
  }
  if (typeof input.message !== "string") {
    return jsonError(400, "A question is required.");
  }

  const message = input.message.trim();
  if (message.length === 0 || message.length > MAX_MESSAGE_LENGTH) {
    return jsonError(400, "Questions must contain between 1 and 600 characters.");
  }
  if (containsSensitiveContactData(message)) {
    return jsonError(400, "Please remove email addresses or phone numbers before sending a question.");
  }

  if (/\b(contact|email|phone|telephone|whatsapp|reach|hire|collaborat|written enquiry|message)\b/i.test(message)) {
    const contactRecord = publicKnowledgeCorpus.find(
      (record) => record.recordId === "capability:contact-page"
    );
    const contactSource = contactRecord?.sources.find(
      (source) => source.sourceId === "src:portfolio:contact-page" && source.uri
    );

    if (contactRecord && contactSource?.uri) {
      return NextResponse.json({
        status: "answered",
        answer: "Use the public Contact page for written enquiries. This assistant does not provide direct contact details.",
        sources: [{
          sourceId: contactSource.sourceId,
          title: contactRecord.name,
          uri: contactSource.uri
        }]
      }, {
        headers: {
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff"
        }
      });
    }
  }

  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL;
  if (!apiKey || !model) {
    return jsonError(503, "The preview assistant is not configured yet.");
  }
  if (!/^[a-z0-9][a-z0-9._-]{1,79}$/i.test(model)) {
    return jsonError(503, "The configured model is invalid.");
  }

  const retrieved = retrievePublicKnowledge(publicKnowledgeCorpus, message, {
    maxRecords: 5,
    maxFactsPerRecord: 8
  });

  if (retrieved.length === 0 || getRetrievedSourceIds(retrieved).length === 0) {
    return NextResponse.json({
      status: "unsupported",
      answer: "I couldn't find enough verified public information to answer that. Try asking about a named project or a topic covered on the portfolio.",
      sources: []
    });
  }

  try {
    const rawAnswer = await generateGeminiAnswer(message, retrieved, { apiKey, model });
    const answer = parseGroundedAnswer(rawAnswer, retrieved);
    return NextResponse.json(answer, {
      headers: {
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff"
      }
    });
  } catch {
    return jsonError(502, "The assistant could not produce a verified response. Please try again later.");
  }
}
