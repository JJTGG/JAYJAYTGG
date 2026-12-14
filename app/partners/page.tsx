import type { Metadata } from "next";
import ScrollReveal from "../components/ScrollReveal";
import { partners } from "../../lib/portfolio";

export const metadata: Metadata = {
  title: "Partners",
  description:
    "A transparent directory of external partner, affiliate, and referral-programme relationships associated with JAYJAYTGG.",
  alternates: {
    canonical: "https://jayjaytgg.vercel.app/partners"
  },
  openGraph: {
    title: "Partners — JAYJAYTGG",
    description:
      "A transparent directory of external partner, affiliate, and referral-programme relationships.",
    url: "https://jayjaytgg.vercel.app/partners",
    siteName: "JAYJAYTGG"
  },
  twitter: {
    card: "summary",
    title: "Partners — JAYJAYTGG",
    description:
      "A transparent directory of external partner, affiliate, and referral-programme relationships."
  }
};

export default function PartnersPage() {
  return (
    <main>
      <section className="border-b border-[var(--line)]">
        <div className="mx-auto w-full max-w-[var(--page-width)] px-[var(--page-gutter)] py-16 sm:py-20 lg:py-28">
          <ScrollReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              Relationships / Partners
            </p>

            <h1 className="mt-6 max-w-4xl text-[clamp(3.2rem,8vw,6.8rem)] font-semibold leading-[0.94] tracking-[-0.075em]">
              Independent work, external relationships.
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg sm:leading-9">
              A record of selected partner, affiliate, and referral-programme
              relationships. These are relationships with independent
              organisations; they do not imply ownership, employment, or
              corporate endorsement.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section aria-labelledby="partner-list-heading">
        <div className="mx-auto w-full max-w-[var(--page-width)] px-[var(--page-gutter)] py-16 sm:py-20 lg:py-24">
          <ScrollReveal>
            <div className="mb-8 flex flex-col gap-4 border-b border-[var(--line)] pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                  External relationships
                </p>
                <h2
                  id="partner-list-heading"
                  className="mt-3 text-3xl font-semibold tracking-[-0.055em] sm:text-4xl"
                >
                  Partner directory
                </h2>
              </div>

              <p className="max-w-md text-sm leading-7 text-[var(--muted)]">
                Relationship labels are kept distinct. Follow the destination
                to learn about each organisation and its current terms.
              </p>
            </div>
          </ScrollReveal>

          <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {partners.map((partner, index) => {
              const destination = partner.referralUrl ?? partner.websiteUrl;

              return (
                <ScrollReveal key={partner.slug} delayMs={index * 35}>
                  <article className="grid gap-5 py-7 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:gap-10 sm:py-8">
                    <div>
                      <p className="font-mono text-xs text-[var(--accent)]">
                        {String(index + 1).padStart(2, "0")} / RELATIONSHIP
                      </p>
                      <h3 className="mt-3 text-2xl font-semibold tracking-[-0.045em]">
                        {partner.name}
                      </h3>
                      <p className="mt-2 text-sm text-[var(--muted)]">
                        {partner.relationshipKind}
                      </p>
                    </div>

                    <div className="min-w-0">
                      <p className="text-sm leading-7 text-[var(--muted)]">
                        {partner.summary}
                      </p>

                      <p className="mt-4 text-xs leading-6 text-[var(--muted)]">
                        {partner.disclosure}
                      </p>

                      <a
                        href={destination}
                        target="_blank"
                        rel="noopener noreferrer sponsored"
                        className="mt-5 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:underline"
                      >
                        Visit {partner.name}
                        <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>

          <p className="mt-7 max-w-3xl text-xs leading-6 text-[var(--muted)]">
            Some destinations use referral or affiliate tracking and may
            provide a commission or other benefit to the publisher if a
            qualifying action occurs. Such benefits are not guaranteed and
            depend on each programme&apos;s terms. Listings are not investment,
            trading, hosting, or product recommendations.
          </p>
        </div>
      </section>
    </main>
  );
}
