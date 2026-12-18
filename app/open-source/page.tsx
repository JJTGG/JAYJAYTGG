import type { Metadata } from "next";
import Link from "next/link";
import ScrollReveal from "../components/ScrollReveal";
import { contributions } from "../../lib/portfolio";

const pageTitle = "Open Source Contributions";
const pageDescription =
  "A record of meaningful, verifiable contributions to independently owned open-source projects, with clear scope and attribution.";
const pageUrl = "https://jayjaytgg.vercel.app/open-source";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pageUrl
  },
  openGraph: {
    type: "website",
    url: pageUrl,
    title: pageTitle + " — JAYJAYTGG",
    description: pageDescription,
    siteName: "JAYJAYTGG"
  },
  twitter: {
    card: "summary",
    title: pageTitle + " — JAYJAYTGG",
    description: pageDescription
  }
};

export default function OpenSourcePage() {
  const contribution = contributions[0];

  if (!contribution) {
    return (
      <main>
        <section className="mx-auto w-full max-w-[var(--page-width)] px-[var(--page-gutter)] py-20 sm:py-28">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            Open source
          </p>
          <h1 className="mt-5 max-w-3xl text-5xl font-semibold leading-[0.98] tracking-[-0.065em] sm:text-6xl">
            Contributions with a clear record.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--muted)]">
            There are no public contribution records available at the moment.
          </p>
        </section>
      </main>
    );
  }

  const mergedDate = new Date(
    contribution.mergedAt + "T00:00:00Z"
  ).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC"
  });

  return (
    <main>
      <section className="border-b border-[var(--line)]">
        <div className="mx-auto w-full max-w-[var(--page-width)] px-[var(--page-gutter)] py-16 sm:py-20 lg:py-24">
          <ScrollReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              Open source / Contributions
            </p>

            <div className="mt-6 grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(240px,0.55fr)] md:items-end md:gap-12">
              <div>
                <h1 className="max-w-4xl text-[clamp(3.2rem,8vw,6.8rem)] font-semibold leading-[0.93] tracking-[-0.075em]">
                  Work in the open.
                </h1>

                <p className="mt-7 max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg sm:leading-9">
                  Meaningful contributions to projects I do not own. Each
                  record separates the upstream project&apos;s ownership from
                  the specific work contributed, with direct evidence and
                  clearly stated boundaries.
                </p>
              </div>

              <p className="border-l border-[var(--line)] pl-5 text-sm leading-7 text-[var(--muted)]">
                A small, evidence-led record. Only work with a clear technical
                contribution and a verifiable public reference belongs here.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section aria-labelledby="contribution-heading">
        <div className="mx-auto w-full max-w-[var(--page-width)] px-[var(--page-gutter)] py-16 sm:py-20 lg:py-24">
          <ScrollReveal>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                Featured contribution / 01
              </p>

              <span className="inline-flex min-h-8 items-center rounded-full border border-[var(--line)] px-3 py-1 text-xs text-[var(--muted)]">
                Merged
              </span>
            </div>

            <div className="grid gap-10 pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(260px,0.62fr)] lg:gap-16">
              <div className="min-w-0">
                <p className="font-mono text-xs text-[var(--muted)]">
                  {contribution.repositoryName} / PR #{contribution.pullRequestNumber}
                </p>

                <h2
                  id="contribution-heading"
                  className="mt-4 text-4xl font-semibold leading-tight tracking-[-0.06em] sm:text-5xl"
                >
                  {contribution.projectName}
                </h2>

                <p className="mt-6 max-w-3xl text-base leading-8 text-[var(--muted)] sm:text-lg sm:leading-9">
                  {contribution.summary}
                </p>

                <div className="mt-9">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                    Contribution scope
                  </h3>

                  <ul className="mt-4 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                    {contribution.contributionScope.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 py-4 text-sm leading-7"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-0.5 font-mono text-xs text-[var(--accent)]"
                        >
                          +
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-9">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                    Outside this contribution
                  </h3>

                  <ul className="mt-4 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                    {contribution.outsideContributionScope.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 py-3 text-sm leading-6 text-[var(--muted)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-0.5 font-mono text-xs"
                        >
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <aside className="h-fit border-y border-[var(--line)] bg-[var(--surface)] p-5 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Contribution record
                </p>

                <dl className="mt-5">
                  <div className="flex items-start justify-between gap-4 border-t border-[var(--line)] py-4">
                    <dt className="text-xs text-[var(--muted)]">Project</dt>
                    <dd className="text-right text-sm font-medium">
                      {contribution.projectName}
                    </dd>
                  </div>

                  <div className="flex items-start justify-between gap-4 border-t border-[var(--line)] py-4">
                    <dt className="text-xs text-[var(--muted)]">Status</dt>
                    <dd className="text-right text-sm font-medium">Merged</dd>
                  </div>

                  <div className="flex items-start justify-between gap-4 border-t border-[var(--line)] py-4">
                    <dt className="text-xs text-[var(--muted)]">Merged</dt>
                    <dd className="text-right text-sm font-medium">
                      {mergedDate}
                    </dd>
                  </div>

                  <div className="border-t border-[var(--line)] py-4">
                    <dt className="text-xs text-[var(--muted)]">Merge commit</dt>
                    <dd className="mt-2 break-all font-mono text-xs leading-6">
                      {contribution.mergeCommitSha}
                    </dd>
                  </div>
                </dl>

                <div className="mt-3 flex flex-col gap-3 border-t border-[var(--line)] pt-5">
                  <Link
                    href={`/open-source/${contribution.slug}`}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-[color:var(--on-accent)] transition-colors hover:bg-[var(--accent-strong)]"
                  >
                    Read contribution record
                    <span aria-hidden="true">↗</span>
                  </Link>
                  <a
                    href={contribution.pullRequestUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-[color:var(--on-accent)] transition-colors hover:bg-[var(--accent-strong)]"
                  >
                    View merged pull request
                    <span aria-hidden="true">↗</span>
                  </a>

                  <a
                    href={contribution.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-[var(--line)] px-4 py-3 text-sm font-medium transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    View upstream repository
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </aside>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="border-y border-[var(--line)] bg-[var(--surface)]">
        <div className="mx-auto w-full max-w-[var(--page-width)] px-[var(--page-gutter)] py-14 sm:py-16 lg:py-20">
          <ScrollReveal>
            <div className="grid gap-8 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] md:gap-14">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                  Verification
                </p>

                <h2 className="mt-4 text-3xl font-semibold tracking-[-0.055em] sm:text-4xl">
                  What the record proves.
                </h2>
              </div>

              <ul className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
                {contribution.verification.map((item) => (
                  <li
                    key={item}
                    className="flex gap-4 py-4 text-sm leading-7"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-0.5 font-mono text-xs text-[var(--accent)]"
                    >
                      /
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section>
        <div className="mx-auto flex w-full max-w-[var(--page-width)] flex-col gap-5 px-[var(--page-gutter)] py-12 sm:flex-row sm:items-center sm:justify-between sm:py-14">
          <p className="max-w-2xl text-sm leading-7 text-[var(--muted)]">
            The upstream project remains independently owned and maintained.
            This page records the specific contribution and its evidence only.
          </p>

          <Link
            href="/work"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-medium text-[var(--accent)] hover:underline"
          >
            Explore independent work
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
