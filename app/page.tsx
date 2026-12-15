import type { Metadata } from "next";
import Link from "next/link";
import ScrollReveal from "./components/ScrollReveal";
import { collaborations, contributions } from "../lib/portfolio";
import { projects } from "../lib/projects";

const pageTitle = "JAYJAYTGG — Independent Builder";
const pageDescription =
  "Independent products, practical tools, open-source contributions, and systems built from ideas.";
const pageUrl = "https://jayjaytgg.vercel.app/";

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: {
    canonical: pageUrl
  },
  openGraph: {
    type: "website",
    url: pageUrl,
    siteName: "JAYJAYTGG",
    title: pageTitle,
    description: pageDescription
  },
  twitter: {
    card: "summary",
    title: pageTitle,
    description: pageDescription
  }
};

const selectedProjects = projects
  .filter((project) => project.portfolioSection === "featured")
  .slice(0, 3);

const leadProject = selectedProjects[0];
const featuredContribution = contributions[0];
const featuredCollaboration = collaborations[0];

const hubProjects = projects
  .filter((project) => project.featuredInHub)
  .slice(0, 3);

export default function Home() {
  return (
    <main>
      <section className="border-b border-[var(--line)]">
        <div className="mx-auto grid w-full max-w-[var(--page-width)] gap-12 px-[var(--page-gutter)] py-16 sm:py-20 md:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)] md:items-center md:gap-10 lg:gap-14 lg:py-24">
          <ScrollReveal>
            <div className="min-w-0">
              <p className="mb-7 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                Independent builder
              </p>

              <h1 className="max-w-3xl text-[clamp(3.2rem,7.5vw,6.8rem)] font-semibold leading-[0.92] tracking-[-0.075em]">
                I build ideas
                <span className="block">into things that</span>
                <span className="block text-[var(--accent)]">
                  actually exist.
                </span>
              </h1>

              <p className="mt-8 max-w-xl text-base leading-8 text-[var(--muted)] sm:text-lg sm:leading-9">
                Products, tools, experiments, and systems. I build to find out
                what an idea can become, what makes it work, and what happens
                when it meets reality.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link
                  href="/work"
                  className="motion-lift inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--accent-strong)]"
                >
                  Explore the work
                  <span className="motion-arrow" aria-hidden="true">
                    ↘
                  </span>
                </Link>

                <Link
                  href="/about"
                  className="inline-flex min-h-12 items-center gap-2 rounded-md border border-[var(--line)] px-4 py-3 text-sm font-medium transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  About my approach
                  <span className="motion-arrow" aria-hidden="true">
                    ↗
                  </span>
                </Link>
              </div>
            </div>
          </ScrollReveal>

          {leadProject && (
            <ScrollReveal delayMs={100}>
              <aside
                aria-label={leadProject.name + " live project preview"}
                className="min-w-0 border-y border-[var(--line)] bg-[var(--surface)]"
              >
                <div className="flex items-center justify-between gap-4 border-b border-[var(--line)] px-4 py-4 sm:px-5">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                      Featured interface
                    </p>
                    <p className="mt-1 truncate text-sm font-semibold">
                      {leadProject.name}
                    </p>
                  </div>

                  <span className="shrink-0 font-mono text-xs text-[var(--accent)]">
                    01 / 03
                  </span>
                </div>

                {leadProject.live ? (
                  <div className="relative overflow-hidden bg-white">
                    <iframe
                      title={leadProject.name + " live website"}
                      src={leadProject.live}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                      className="block h-[360px] w-full border-0 sm:h-[430px] md:h-[440px] lg:h-[500px]"
                    />
                  </div>
                ) : (
                  <div className="flex min-h-[360px] items-center justify-center px-6 py-10 text-center">
                    <p className="max-w-sm text-sm leading-7 text-[var(--muted)]">
                      A live interface is not currently available for this
                      project.
                    </p>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] px-4 py-4 sm:px-5">
                  <span className="text-xs text-[var(--muted)]">
                    {leadProject.status}
                  </span>

                  <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
                    <Link
                      href={"/work/" + leadProject.slug}
                      className="font-medium text-[var(--accent)] hover:underline"
                    >
                      Project record ↗
                    </Link>

                    {leadProject.live && (
                      <a
                        href={leadProject.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--muted)] hover:text-[var(--foreground)]"
                      >
                        Open live site ↗
                      </a>
                    )}
                  </div>
                </div>

                <p className="px-4 pb-4 text-xs leading-5 text-[var(--muted)] sm:px-5">
                  Some sites prevent embedded previews. Use the live-site link
                  above when the interface does not load here.
                </p>
              </aside>
            </ScrollReveal>
          )}
        </div>
      </section>

      <section
        id="selected-work"
        aria-labelledby="selected-work-heading"
        className="border-b border-[var(--line)]"
      >
        <div className="mx-auto w-full max-w-[var(--page-width)] px-[var(--page-gutter)] py-16 sm:py-20 lg:py-24">
          <ScrollReveal>
            <div className="grid gap-6 border-b border-[var(--line)] pb-7 md:grid-cols-[minmax(0,1fr)_minmax(240px,0.55fr)] md:items-end md:gap-12">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                  01 / Selected work
                </p>

                <h2
                  id="selected-work-heading"
                  className="mt-4 max-w-3xl text-3xl font-semibold leading-tight tracking-[-0.055em] sm:text-4xl md:text-5xl"
                >
                  Three projects. Different problems.
                </h2>
              </div>

              <div>
                <p className="text-sm leading-7 text-[var(--muted)] sm:text-base sm:leading-8">
                  A small selection of independently built products and
                  platforms. Their status and availability remain distinct.
                </p>

                <Link
                  href="/work"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)] hover:underline"
                >
                  Browse all work
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          </ScrollReveal>

          <div className="divide-y divide-[var(--line)]">
            {selectedProjects.map((project, index) => (
              <ScrollReveal key={project.slug} delayMs={index * 60}>
                <article className="grid gap-4 py-7 sm:py-8 md:grid-cols-[56px_minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-7">
                  <span className="pt-1 font-mono text-xs text-[var(--accent)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-[0.13em] text-[var(--muted)]">
                      {project.type}
                    </p>

                    <h3 className="mt-2 text-2xl font-semibold tracking-[-0.05em] sm:text-3xl">
                      {project.name}
                    </h3>

                    <p className="mt-3 text-xs text-[var(--muted)]">
                      {project.status}
                    </p>
                  </div>

                  <div className="min-w-0">
                    <p className="max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-base sm:leading-8">
                      {project.shortDescription}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm">
                      <Link
                        href={"/work/" + project.slug}
                        className="font-medium text-[var(--accent)] hover:underline"
                      >
                        Project record ↗
                      </Link>

                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--muted)] hover:text-[var(--foreground)]"
                        >
                          Live project ↗
                        </a>
                      )}

                      {project.source && (
                        <a
                          href={project.source}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--muted)] hover:text-[var(--foreground)]"
                        >
                          Source code ↗
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {featuredContribution && (
        <section
          aria-labelledby="open-source-heading"
          className="border-b border-[var(--line)]"
        >
          <div className="mx-auto w-full max-w-[var(--page-width)] px-[var(--page-gutter)] py-16 sm:py-20 lg:py-24">
            <ScrollReveal>
              <div className="grid gap-9 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-14">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                    02 / Open source
                  </p>

                  <h2
                    id="open-source-heading"
                    className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.055em] sm:text-4xl"
                  >
                    Contribute with a clear boundary.
                  </h2>

                  <p className="mt-5 max-w-lg text-sm leading-7 text-[var(--muted)] sm:text-base sm:leading-8">
                    External projects keep their own ownership. My contribution
                    is described by its actual scope and the evidence that
                    supports it.
                  </p>

                  <Link
                    href="/open-source"
                    className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)] hover:underline"
                  >
                    Explore open-source work
                    <span aria-hidden="true">↗</span>
                  </Link>
                </div>

                <article className="border-y border-[var(--line)] py-6 sm:py-7">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="font-mono text-xs text-[var(--muted)]">
                      {featuredContribution.repositoryName} / PR #
                      {featuredContribution.pullRequestNumber}
                    </p>

                    <span className="text-xs text-[var(--muted)]">
                      Merged
                    </span>
                  </div>

                  <h3 className="mt-5 text-3xl font-semibold tracking-[-0.055em] sm:text-4xl">
                    {featuredContribution.projectName}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[var(--muted)] sm:text-base sm:leading-8">
                    {featuredContribution.summary}
                  </p>

                  <a
                    href={featuredContribution.pullRequestUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[var(--foreground)] hover:text-[var(--accent)]"
                  >
                    Read merged pull request
                    <span aria-hidden="true">↗</span>
                  </a>
                </article>
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      {featuredCollaboration && (
        <section
          aria-labelledby="collaborations-heading"
          className="border-b border-[var(--line)]"
        >
          <div className="mx-auto w-full max-w-[var(--page-width)] px-[var(--page-gutter)] py-16 sm:py-20 lg:py-24">
            <ScrollReveal>
              <div className="grid gap-8 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-14">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                    03 / Collaborations
                  </p>

                  <h2
                    id="collaborations-heading"
                    className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.055em] sm:text-4xl"
                  >
                    Some work is shared.
                  </h2>

                  <p className="mt-5 max-w-lg text-sm leading-7 text-[var(--muted)] sm:text-base sm:leading-8">
                    Collaborative work keeps its original ownership and
                    authorship. The role credited here is the work actually
                    contributed.
                  </p>

                  <Link
                    href="/collaborations"
                    className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)] hover:underline"
                  >
                    Explore collaborations
                    <span aria-hidden="true">↗</span>
                  </Link>
                </div>

                <article className="relative isolate overflow-hidden border-y border-[var(--line)] py-6 sm:py-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="font-mono text-xs text-[var(--accent)]">
                      COLLABORATION / 01
                    </p>
                    <p className="text-xs text-[var(--muted)]">
                      {featuredCollaboration.userRole}
                    </p>
                  </div>

                  <h3 className="mt-6 text-3xl font-semibold tracking-[-0.055em] sm:text-4xl">
                    {featuredCollaboration.name}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[var(--muted)] sm:text-base sm:leading-8">
                    {featuredCollaboration.summary}
                  </p>

                  <p className="mt-5 text-xs leading-6 text-[var(--muted)]">
                    Project owner: {featuredCollaboration.projectOwner}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm">
                    <Link
                      href={"/collaborations/" + featuredCollaboration.slug}
                      className="font-medium text-[var(--accent)] hover:underline"
                    >
                      Collaboration record ↗
                    </Link>

                    <a
                      href={featuredCollaboration.publicUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--muted)] hover:text-[var(--foreground)]"
                    >
                      Visit website ↗
                    </a>
                  </div>
                </article>
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      <section
        aria-labelledby="tgg-hub-heading"
        className="border-b border-[var(--line)]"
      >
        <div className="mx-auto grid w-full max-w-[var(--page-width)] gap-10 px-[var(--page-gutter)] py-16 sm:py-20 md:grid-cols-[minmax(0,1fr)_minmax(260px,0.7fr)] md:items-center md:gap-14 lg:py-24">
          <ScrollReveal>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                04 / TGG HUB
              </p>

              <h2
                id="tgg-hub-heading"
                className="mt-4 max-w-3xl text-3xl font-semibold leading-tight tracking-[-0.055em] sm:text-4xl md:text-5xl"
              >
                Independent by design. Connected by purpose.
              </h2>

              <p className="mt-6 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-base sm:leading-8">
                TGG HUB is the wider ecosystem identity for selected
                independently built work. Each project keeps its own purpose,
                audience, ownership, and development stage. Connection does
                not require artificial integrations or a single product
                experience.
              </p>

              <Link
                href="/tgg-hub"
                className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)] hover:underline"
              >
                Understand the ecosystem
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={100}>
            <aside className="border-y border-[var(--line)] py-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                Selected ecosystem work
              </p>

              {hubProjects.length > 0 ? (
                <ul className="mt-4 divide-y divide-[var(--line)]">
                  {hubProjects.map((project) => (
                    <li key={project.slug} className="py-4">
                      <Link
                        href={"/work/" + project.slug}
                        className="group flex items-center justify-between gap-4"
                      >
                        <span className="min-w-0">
                          <span className="block font-medium transition-colors group-hover:text-[var(--accent)]">
                            {project.name}
                          </span>
                          <span className="mt-1 block text-xs text-[var(--muted)]">
                            {project.status}
                          </span>
                        </span>

                        <span
                          aria-hidden="true"
                          className="motion-arrow shrink-0 text-sm text-[var(--muted)] group-hover:text-[var(--accent)]"
                        >
                          ↗
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                  The ecosystem catalogue is being prepared.
                </p>
              )}
            </aside>
          </ScrollReveal>
        </div>
      </section>

      {process.env.VERCEL_ENV === "preview" &&
        process.env.AI_VISITOR_ASSISTANT_ENABLED === "true" && (
          <section aria-label="Portfolio assistant" className="border-b border-[var(--line)]">
            <div className="mx-auto flex w-full max-w-[var(--page-width)] flex-wrap items-center justify-between gap-6 px-[var(--page-gutter)] py-10 sm:py-12">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                  Portfolio intelligence / Preview
                </p>
                <h2 className="mt-3 text-2xl font-semibold tracking-[-0.045em] sm:text-3xl">
                  Have a question about the work?
                </h2>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  Ask the portfolio assistant for answers grounded in reviewed public records and source links.
                </p>
              </div>
              <Link
                href="/assistant"
                className="inline-flex min-h-11 items-center gap-3 rounded-md border border-[var(--line)] px-4 py-3 text-sm font-semibold transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                Ask the assistant
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </section>
        )}

      <section aria-label="About and contact">
        <div className="mx-auto grid w-full max-w-[var(--page-width)] gap-px border-b border-[var(--line)] bg-[var(--line)] md:grid-cols-2">
          <ScrollReveal>
            <article className="h-full bg-[var(--background)] px-[var(--page-gutter)] py-16 sm:py-20 lg:py-24">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                05 / About
              </p>

              <h2 className="mt-4 max-w-xl text-3xl font-semibold leading-tight tracking-[-0.055em] sm:text-4xl">
                Building by learning, testing, and refining.
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-[var(--muted)] sm:text-base sm:leading-8">
                I began exploring programming in 2019 and started actively
                building in 2021. My approach is grounded in practical
                engineering, honest evaluation, and understanding what
                happens when ideas meet real constraints.
              </p>

              <Link
                href="/about"
                className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)] hover:underline"
              >
                More about my approach
                <span aria-hidden="true">↗</span>
              </Link>
            </article>
          </ScrollReveal>

          <ScrollReveal delayMs={80}>
            <article className="h-full bg-[var(--background)] px-[var(--page-gutter)] py-16 sm:py-20 lg:py-24">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                06 / Contact
              </p>

              <h2 className="mt-4 max-w-xl text-3xl font-semibold leading-tight tracking-[-0.055em] sm:text-4xl">
                Start with a written conversation.
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-[var(--muted)] sm:text-base sm:leading-8">
                For professional opportunities, technical collaborations,
                open-source work, or relevant questions. Email is the primary
                way to get in touch.
              </p>

              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3">
                <a
                  href="mailto:kidjayjaytgg@gmail.com"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)] hover:underline"
                >
                  Send an email
                  <span aria-hidden="true">↗</span>
                </a>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)]"
                >
                  Contact details
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </article>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
