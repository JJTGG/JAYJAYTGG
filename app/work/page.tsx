import type { Metadata } from "next";
import Link from "next/link";
import ScrollReveal from "../components/ScrollReveal";
import { publicProjectRecords } from "../../lib/portfolio";
import type { ProjectRecord } from "../../lib/portfolio/types";

const pageTitle = "Work";
const pageDescription =
  "Explore independently built products, systems, tools, and technical explorations by JAYJAYTGG.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "https://jayjaytgg.vercel.app/work"
  },
  openGraph: {
    title: "Work — JAYJAYTGG",
    description: pageDescription,
    url: "https://jayjaytgg.vercel.app/work",
    siteName: "JAYJAYTGG"
  },
  twitter: {
    card: "summary",
    title: "Work — JAYJAYTGG",
    description: pageDescription
  }
};

type WorkGroup = {
  title: string;
  description: string;
  records: ProjectRecord[];
};

const groups: WorkGroup[] = [
  {
    title: "Products & Platforms",
    description:
      "User-facing products and platforms built to address practical needs.",
    records: publicProjectRecords.filter(
      (project) => project.category === "Products & Platforms"
    )
  },
  {
    title: "Systems & Tools",
    description:
      "Technical systems, utilities, learning tools, and engineering work.",
    records: publicProjectRecords.filter((project) =>
      [
        "Tools & Utilities",
        "Learning & Knowledge",
        "Research & Engineering"
      ].includes(project.category)
    )
  },
  {
    title: "Explorations",
    description:
      "Experiments, prototypes, and unfinished work presented with their current limitations.",
    records: publicProjectRecords.filter(
      (project) => project.category === "Experiments"
    )
  }
].filter((group) => group.records.length > 0);

function ProjectEntry({
  project,
  index
}: {
  project: ProjectRecord;
  index: number;
}) {
  return (
    <article className="grid gap-5 border-t border-[var(--line)] py-7 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:gap-10 sm:py-8">
      <div className="min-w-0">
        <p className="font-mono text-xs text-[var(--accent)]">
          {String(index + 1).padStart(2, "0")} / {project.typeLabel}
        </p>

        <h3 className="mt-3 text-2xl font-semibold tracking-[-0.045em] sm:text-3xl">
          <Link
            href={`/work/${project.slug}`}
            className="transition-colors hover:text-[var(--accent)]"
          >
            {project.name}
          </Link>
        </h3>

        <div className="mt-4 flex flex-wrap gap-2">
          <span className="rounded-full border border-[var(--line)] px-3 py-1 text-xs text-[var(--muted)]">
            {project.lifecycle}
          </span>
          <span className="rounded-full border border-[var(--line)] px-3 py-1 text-xs text-[var(--muted)]">
            {project.availability}
          </span>
        </div>
      </div>

      <div className="min-w-0">
        <p className="text-sm leading-7 text-[var(--muted)] sm:text-base sm:leading-8">
          {project.shortDescription}
        </p>

        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm">
          <Link
            href={`/work/${project.slug}`}
            className="font-medium text-[var(--accent)] hover:underline"
          >
            Project record <span aria-hidden="true">↗</span>
          </Link>

          {project.websiteUrl && (
            <a
              href={project.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--muted)] hover:text-[var(--foreground)]"
            >
              Live project <span aria-hidden="true">↗</span>
            </a>
          )}

          {project.repositoryUrl && (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--muted)] hover:text-[var(--foreground)]"
            >
              Source code <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function WorkPage() {
  return (
    <main>
      <section className="border-b border-[var(--line)]">
        <div className="mx-auto grid w-full max-w-[var(--page-width)] gap-10 px-[var(--page-gutter)] py-16 sm:py-20 md:grid-cols-[minmax(0,1.2fr)_minmax(240px,0.8fr)] md:items-end md:gap-16 lg:py-28">
          <ScrollReveal>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                Work / Independent projects
              </p>

              <h1 className="mt-6 max-w-4xl text-[clamp(3.2rem,8vw,6.8rem)] font-semibold leading-[0.94] tracking-[-0.075em]">
                Built, tested, and still becoming.
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg sm:leading-9">
                A record of products, systems, tools, and explorations
                developed independently. Each entry describes what exists,
                its current state, and the evidence available to inspect.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={100}>
            <aside className="border-y border-[var(--line)] py-6 sm:py-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                Public catalogue
              </p>
              <p className="mt-4 font-mono text-5xl font-semibold tracking-[-0.07em]">
                {String(publicProjectRecords.length).padStart(2, "0")}
              </p>
              <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                Published project records. Archived and private work is
                intentionally excluded.
              </p>
            </aside>
          </ScrollReveal>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[var(--page-width)] px-[var(--page-gutter)] py-14 sm:py-18 lg:py-24">
        {groups.map((group, groupIndex) => (
          <section
            key={group.title}
            aria-labelledby={`group-${groupIndex}`}
            className={groupIndex > 0 ? "mt-16 sm:mt-20" : ""}
          >
            <ScrollReveal>
              <div className="grid gap-4 border-b border-[var(--line)] pb-6 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:gap-10">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                    Collection / {String(groupIndex + 1).padStart(2, "0")}
                  </p>
                  <h2
                    id={`group-${groupIndex}`}
                    className="mt-3 text-2xl font-semibold tracking-[-0.045em] sm:text-3xl"
                  >
                    {group.title}
                  </h2>
                </div>
                <p className="max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-base sm:leading-8">
                  {group.description}
                </p>
              </div>
            </ScrollReveal>

            <div>
              {group.records.map((project, index) => (
                <ScrollReveal key={project.slug} delayMs={index * 35}>
                  <ProjectEntry project={project} index={index} />
                </ScrollReveal>
              ))}
            </div>
          </section>
        ))}

        <section className="mt-16 border-t border-[var(--line)] pt-8 sm:mt-20">
          <p className="max-w-2xl text-sm leading-7 text-[var(--muted)]">
            Project lifecycle, public availability, and publication status
            are separate. A project may be visible here while still being in
            development, restricted to preview, or subject to stated
            limitations.
          </p>
        </section>
      </div>
    </main>
  );
}
