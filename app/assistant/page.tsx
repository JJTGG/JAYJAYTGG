import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import VisitorAssistant from "../../components/VisitorAssistant";

export const metadata: Metadata = {
  title: "Portfolio Assistant",
  description: "Ask evidence-grounded questions about the public JAYJAYTGG portfolio.",
  robots: {
    index: false,
    follow: false
  }
};

export default function AssistantPage() {
  const isPreview = process.env.VERCEL_ENV === "preview";
  const isLocalDevelopment =
    process.env.NODE_ENV === "development" && !process.env.VERCEL_ENV;

  if ((!isPreview && !isLocalDevelopment) ||
      process.env.AI_VISITOR_ASSISTANT_ENABLED !== "true") {
    notFound();
  }

  return (
    <main>
      <section className="border-b border-[var(--line)]">
        <div className="mx-auto w-full max-w-[var(--page-width)] px-[var(--page-gutter)] py-12 sm:py-16">
          <Link
            href="/"
            className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
          >
            ← Back to portfolio
          </Link>
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            JAYJAYTGG / Intelligence
          </p>
          <h1 className="mt-4 max-w-3xl text-[clamp(2.7rem,7vw,5rem)] font-semibold leading-[0.96] tracking-[-0.07em]">
            Understand the work behind the page.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--muted)]">
            Ask about projects, tools, experiments and the public engineering approach. Answers are limited to reviewed public evidence and include source links.
          </p>
        </div>
      </section>
      <div className="mx-auto w-full max-w-[var(--page-width)] px-[var(--page-gutter)] py-10 sm:py-14">
        <VisitorAssistant />
      </div>
    </main>
  );
}
