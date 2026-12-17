import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ScrollReveal from "../../components/ScrollReveal";
import { contributions } from "../../../lib/portfolio";

type ContributionPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return contributions.map((contribution) => ({
    slug: contribution.slug
  }));
}

export async function generateMetadata({
  params
}: ContributionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const contribution = contributions.find((item) => item.slug === slug);

  if (!contribution) {
    return {
      title: "Contribution not found",
      robots: { index: false, follow: false }
    };
  }

  const title = `${contribution.projectName} contribution`;
  const description = contribution.summary;
  const url = `https://jayjaytgg.vercel.app/open-source/${contribution.slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} — JAYJAYTGG`,
      description,
      url,
      siteName: "JAYJAYTGG"
    },
    twitter: {
      card: "summary",
      title: `${title} — JAYJAYTGG`,
      description
    }
  };
}

export default async function ContributionDetailPage({
  params
}: ContributionPageProps) {
  const { slug } = await params;
  const contribution = contributions.find((item) => item.slug === slug);

  if (!contribution) {
    notFound();
  }

  const mergedDate = new Date(
    `${contribution.mergedAt}T00:00:00Z`
  ).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC"
  });

  return (
    <main>
      <section className="border-b border-[var(--line)]">
        <div className="mx-auto w-full max-w-[var(--page-width)] px-[var(--page-gutter)] py-12 sm:py-16 lg:py-20">
          <Link
            href="/open-source"
            className="inline-flex min-h-10 items-center gap-2 text-sm text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
          >
            <span aria-hidden="true">←</span>
            Back to Open Source
          </Link>

          <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(240px,0.9fr)] md:items-end md:gap-16">
            <ScrollReveal>
              <div>
                <p className="font-mono text-xs text-[var(--accent)]">
                  {contribution.repositoryName} / PR #{contribution.pullRequestNumber}
                </p>
                <h1 className="mt-5 max-w-4xl text-[clamp(3rem,7vw,6rem)] font-semibold leading-[0.95] tracking-[-0.07em]">
                  {contribution.projectName}
                </h1>
                <p className="mt-6 max-w-3xl text-base leading-8 text-[var(--muted)] sm:text-lg sm:leading-9">
                  {contribution.summary}
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={100}>
              <aside className="border-y border-[var(--line)] bg-[var(--surface)] p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Contribution record
                </p>
                <dl className="mt-5">
                  <div className="flex justify-between gap-4 border-t border-[var(--line)] py-3">
                    <dt className="text-xs text-[var(--muted)]">Status</dt>
                    <dd className="text-sm font-medium">Merged</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-[var(--line)] py-3">
                    <dt className="text-xs text-[var(--muted)]">Merged</dt>
                    <dd className="text-sm font-medium">{mergedDate}</dd>
                  </div>
                  <div className="border-t border-[var(--line)] py-3">
                    <dt className="text-xs text-[var(--muted)]">Merge commit</dt>
                    <dd className="mt-2 break-all font-mono text-xs leading-6">
                      {contribution.mergeCommitSha}
                    </dd>
                  </div>
                </dl>
                <a
                  href={contribution.pullRequestUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-[color:var(--on-accent)] transition-colors hover:bg-[var(--accent-strong)]"
                >
                  View merged pull request
                  <span aria-hidden="true">↗</span>
                </a>
                <a
                  href={contribution.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 border border-[var(--line)] px-4 py-3 text-sm font-medium transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  View upstream repository
                  <span aria-hidden="true">↗</span>
                </a>
              </aside>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="scope-heading">
        <div className="mx-auto grid w-full max-w-[var(--page-width)] gap-10 px-[var(--page-gutter)] py-16 sm:py-20 md:grid-cols-2 md:gap-14 lg:py-24">
          <ScrollReveal>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                01 / What I contributed
              </p>
              <h2
                id="scope-heading"
                className="mt-4 text-3xl font-semibold tracking-[-0.055em] sm:text-4xl"
              >
                Contribution scope.
              </h2>
              <ul className="mt-7 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                {contribution.contributionScope.map((item) => (
                  <li key={item} className="flex gap-3 py-4 text-sm leading-7">
                    <span aria-hidden="true" className="font-mono text-xs text-[var(--accent)]">+</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={80}>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                02 / What this does not claim
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.055em] sm:text-4xl">
                Outside the scope.
              </h2>
              <ul className="mt-7 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                {contribution.outsideContributionScope.map((item) => (
                  <li key={item} className="flex gap-3 py-4 text-sm leading-7 text-[var(--muted)]">
                    <span aria-hidden="true" className="font-mono text-xs">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="border-y border-[var(--line)] bg-[var(--surface)]">
        <div className="mx-auto grid w-full max-w-[var(--page-width)] gap-8 px-[var(--page-gutter)] py-16 sm:py-20 md:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] md:gap-16">
          <ScrollReveal>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                03 / Verification
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.055em] sm:text-4xl">
                Evidence behind the record.
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={80}>
            <ul className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {contribution.verification.map((item) => (
                <li key={item} className="flex gap-4 py-4 text-sm leading-7">
                  <span aria-hidden="true" className="font-mono text-xs text-[var(--accent)]">/</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>

      <section>
        <div className="mx-auto w-full max-w-[var(--page-width)] px-[var(--page-gutter)] py-12 sm:py-14">
          <p className="max-w-3xl text-sm leading-7 text-[var(--muted)]">
            The upstream repository remains independently owned and
            maintained. This record describes only the contribution and
            evidence associated with this pull request.
          </p>
        </div>
      </section>
    </main>
  );
}
