"use client";

import { FormEvent, useState } from "react";

type AssistantSource = {
  sourceId: string;
  title: string;
  uri: string;
};

type AssistantReply = {
  answer: string;
  status: "answered" | "unsupported";
  sources: AssistantSource[];
};

type Message = {
  id: number;
  role: "visitor" | "assistant";
  text: string;
  sources?: AssistantSource[];
  status?: "answered" | "unsupported";
};

const suggestions = [
  "What is Meayu?",
  "What projects are focused on learning?",
  "What is the approach behind JAYJAYTGG's work?"
];

export default function VisitorAssistant() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [acceptedDisclosure, setAcceptedDisclosure] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submitQuestion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = question.trim();

    if (!message || loading) return;
    const isContactQuestion = /\b(contact|email|phone|telephone|whatsapp|reach|hire|collaborat|written enquiry|message)\b/i.test(message);
    if (!isContactQuestion && !acceptedDisclosure) {
      setError("Review and accept the Google Gemini data-use notice before sending a question.");
      return;
    }

    setError(null);
    setQuestion("");
    setMessages((current) => [
      ...current,
      { id: Date.now(), role: "visitor", text: message }
    ]);
    setLoading(true);

    try {
      const response = await fetch("/api/intelligence", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message })
      });

      const body = await response.json();

      if (!response.ok) {
        throw new Error(
          typeof body.error === "string"
            ? body.error
            : "The assistant is temporarily unavailable."
        );
      }

      const reply = body as AssistantReply;
      setMessages((current) => [
        ...current,
        {
          id: Date.now() + 1,
          role: "assistant",
          text: reply.answer,
          sources: reply.sources ?? [],
          status: reply.status
        }
      ]);
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "The assistant is temporarily unavailable."
      );
    } finally {
      setLoading(false);
    }
  }

  function resetConversation() {
    setMessages([]);
    setQuestion("");
    setAcceptedDisclosure(false);
    setError(null);
  }

  return (
    <section className="mx-auto w-full max-w-3xl">
      <div className="border-y border-[var(--line)] py-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
              Portfolio intelligence / Preview
            </p>
            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
              Ask about public projects, tools, experiments and the builder&apos;s published approach.
            </p>
          </div>
          <button
            type="button"
            onClick={resetConversation}
            className="min-h-10 rounded-md border border-[var(--line)] px-3 py-2 text-sm transition-colors hover:border-[var(--accent)]"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="space-y-5 py-6" aria-live="polite" aria-relevant="additions">
        {messages.length === 0 ? (
          <div className="rounded-lg border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6">
            <h2 className="text-lg font-semibold tracking-[-0.03em]">
              What would you like to understand?
            </h2>
            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
              The assistant uses a curated set of public portfolio facts. If the available evidence does not support an answer, it should say so.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => setQuestion(suggestion)}
                  className="rounded-md border border-[var(--line)] px-3 py-2 text-left text-sm transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((message) => (
            <article
              key={message.id}
              className={
                message.role === "visitor"
                  ? "ml-6 rounded-lg bg-[var(--surface)] p-4 sm:ml-16 sm:p-5"
                  : "mr-2 border-l-2 border-[var(--accent)] py-1 pl-4 sm:mr-8 sm:pl-5"
              }
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
                {message.role === "visitor" ? "Your question" : "Portfolio assistant"}
              </p>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-7">
                {message.text}
              </p>
              {message.role === "assistant" && message.sources && message.sources.length > 0 && (
                <div className="mt-4 border-t border-[var(--line)] pt-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
                    Evidence
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
                    {message.sources.map((source) => (
                      <li key={source.sourceId}>
                        <a
                          href={source.uri}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-[var(--accent)] underline-offset-4 hover:underline"
                        >
                          {source.title} source
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {message.role === "assistant" && message.status === "unsupported" && (
                <p className="mt-3 text-xs text-[var(--muted)]">
                  No supporting source was available for this answer.
                </p>
              )}
            </article>
          ))
        )}

        {loading && (
          <p className="text-sm text-[var(--muted)]" role="status">
            Checking the approved portfolio records…
          </p>
        )}
      </div>

      <form onSubmit={submitQuestion} className="border-t border-[var(--line)] pt-5">
        <label htmlFor="visitor-question" className="text-sm font-semibold">
          Ask a question
        </label>
        <textarea
          id="visitor-question"
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          maxLength={600}
          rows={3}
          placeholder="Ask about a project, its purpose, or the public evidence behind it."
          className="mt-2 w-full resize-y rounded-md border border-[var(--line)] bg-[var(--background)] px-4 py-3 text-sm leading-7 outline-none transition-colors placeholder:text-[var(--muted)] focus:border-[var(--accent)]"
          disabled={loading}
        />
        <div className="mt-2 flex items-center justify-between gap-3 text-xs text-[var(--muted)]">
          <span>Maximum 600 characters. Do not include personal or confidential information.</span>
          <span>{question.length}/600</span>
        </div>

        <div className="mt-5 rounded-lg border border-[var(--line)] bg-[var(--surface)] p-4">
          <p className="text-sm font-semibold">Google Gemini data-use notice</p>
          <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
            Questions about the portfolio are sent to Google Gemini with selected public excerpts to generate an answer. This preview may use Google AI Studio&apos;s Free tier; Google may use Free-tier content to improve its products. Do not submit passwords, private information, contact details or sensitive personal data. Contact requests are handled locally and are not sent to Gemini.
          </p>
          <label className="mt-4 flex cursor-pointer items-start gap-3 text-sm leading-6">
            <input
              type="checkbox"
              checked={acceptedDisclosure}
              onChange={(event) => setAcceptedDisclosure(event.target.checked)}
              className="mt-1 size-4 shrink-0 accent-[var(--accent)]"
            />
            <span>
              I understand that my question is processed by Google Gemini and have read the data-use notice.
            </span>
          </label>
        </div>

        {error && (
          <p className="mt-4 text-sm text-red-600" role="alert">
            {error}
          </p>
        )}

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="max-w-xl text-xs leading-6 text-[var(--muted)]">
            Automated answers can be wrong. Check the evidence links. Each question is processed independently; previous messages are not sent with the next request. The rest of the portfolio remains available without AI.
          </p>
          <button
            type="submit"
            disabled={
              loading ||
              question.trim().length === 0 ||
              (!acceptedDisclosure && !/\b(contact|email|phone|telephone|whatsapp|reach|hire|collaborat|written enquiry|message)\b/i.test(question))
            }
            className="min-h-11 rounded-md bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {loading ? "Thinking…" : "Send question"}
          </button>
        </div>
      </form>
    </section>
  );
}
