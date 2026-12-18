import type { Metadata } from "next";
import Link from "next/link";
import ScrollReveal from "../components/ScrollReveal";

const contactEmail = "kidjayjaytgg@gmail.com";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with JAYJAYTGG about professional opportunities, technical collaborations, open-source work, and relevant enquiries.",
  alternates: {
    canonical: "https://jayjaytgg.vercel.app/contact"
  },
  openGraph: {
    title: "Contact — JAYJAYTGG",
    description:
      "Written-first contact for professional opportunities, technical collaborations, and relevant enquiries.",
    url: "https://jayjaytgg.vercel.app/contact",
    siteName: "JAYJAYTGG"
  },
  twitter: {
    card: "summary",
    title: "Contact — JAYJAYTGG",
    description:
      "Written-first contact for professional opportunities, technical collaborations, and relevant enquiries."
  }
};

const enquiryTypes = [
  {
    title: "Professional opportunities",
    description:
      "Remote roles, independent engineering work, and opportunities where the work and expectations are clearly defined."
  },
  {
    title: "Technical collaborations",
    description:
      "Thoughtful product work, engineering collaborations, and projects with a clear purpose."
  },
  {
    title: "Open-source work",
    description:
      "Issues, contributions, and discussions around software and developer tools."
  },
  {
    title: "Relevant enquiries",
    description:
      "Questions about published projects, technical decisions, or the work presented here."
  }
];

export default function ContactPage() {
  return (
    <main>
      <section className="border-b border-[var(--line)]">
        <div className="mx-auto grid w-full max-w-[var(--page-width)] gap-12 px-[var(--page-gutter)] py-16 sm:py-20 md:grid-cols-[minmax(0,1.15fr)_minmax(260px,0.85fr)] md:items-end md:gap-16 lg:py-28">
          <ScrollReveal>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                Contact / Written first
              </p>

              <h1 className="mt-6 max-w-4xl text-[clamp(3.2rem,8vw,6.8rem)] font-semibold leading-[0.94] tracking-[-0.075em]">
                Start with a message.
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg sm:leading-9">
                If you have a relevant opportunity, a technical collaboration
                in mind, or a question about my work, email is the best way to
                reach me.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={100}>
            <aside className="border-y border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                Direct email
              </p>

              <a
                href={`mailto:${contactEmail}`}
                className="mt-5 block break-all text-xl font-semibold tracking-[-0.04em] text-[var(--accent)] underline-offset-4 hover:underline sm:text-2xl"
              >
                {contactEmail}
              </a>

              <p className="mt-5 text-sm leading-7 text-[var(--muted)]">
                Email keeps the conversation clear and gives both sides room
                to review the details. No phone or video call is required to
                make an initial enquiry.
              </p>

              <a
                href={`mailto:${contactEmail}?subject=${encodeURIComponent("Enquiry from your portfolio")}`}
                className="mt-7 inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[color:var(--on-accent)] transition-colors hover:bg-[var(--accent-strong)]"
              >
                Send an email
                <span aria-hidden="true">↗</span>
              </a>
              <div className="mt-5 flex flex-wrap gap-x-5 text-sm">
                <a className="inline-flex min-h-11 items-center underline" href="https://wa.me/2348154841438">Message me directly on WhatsApp</a>
                <a className="inline-flex min-h-11 items-center underline" href="https://github.com/JJTGG">GitHub</a>
                <a className="inline-flex min-h-11 items-center underline" href="https://t.me/JAYVORTEX_WEB3">Telegram</a>
              </div>
            </aside>
          </ScrollReveal>
        </div>
      </section>

      <section aria-labelledby="enquiries-heading">
        <div className="mx-auto w-full max-w-[var(--page-width)] px-[var(--page-gutter)] py-16 sm:py-20 lg:py-24">
          <ScrollReveal>
            <div className="grid gap-8 md:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] md:gap-16">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                  What to reach out about
                </p>
                <h2
                  id="enquiries-heading"
                  className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.055em] sm:text-4xl"
                >
                  Relevant conversations.
                </h2>
              </div>

              <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
                {enquiryTypes.map((item, index) => (
                  <article
                    key={item.title}
                    className="grid gap-3 py-5 sm:grid-cols-[48px_minmax(0,1fr)] sm:gap-5 sm:py-6"
                  >
                    <span className="font-mono text-xs text-[var(--accent)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight">
                        {item.title}
                      </h3>
                      <p className="mt-2 max-w-2xl text-sm leading-7 text-[var(--muted)]">
                        {item.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="border-y border-[var(--line)] bg-[var(--surface)]">
        <div className="mx-auto flex w-full max-w-[var(--page-width)] flex-col gap-5 px-[var(--page-gutter)] py-12 sm:flex-row sm:items-center sm:justify-between sm:py-14">
          <p className="max-w-2xl text-sm leading-7 text-[var(--muted)]">
            Not sure whether your enquiry fits? Send a concise explanation.
            I review messages based on relevance, scope, and availability.
          </p>

          <Link
            href="/work"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-medium text-[var(--accent)] hover:underline"
          >
            Review the work first
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
