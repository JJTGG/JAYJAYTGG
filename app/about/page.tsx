import type { Metadata } from "next";
import Link from "next/link";
import ScrollReveal from "../components/ScrollReveal";

const pageDescription =
  "The journey, engineering approach, technical capabilities, and working philosophy of JAYJAYTGG, an independent software builder.";

export const metadata: Metadata = {
  title: "About",
  description: pageDescription,
  alternates: {
    canonical: "https://jayjaytgg.vercel.app/about"
  },
  openGraph: {
    title: "About — JAYJAYTGG",
    description: pageDescription,
    url: "https://jayjaytgg.vercel.app/about",
    siteName: "JAYJAYTGG"
  },
  twitter: {
    card: "summary",
    title: "About — JAYJAYTGG",
    description: pageDescription
  }
};

const capabilities = [
  {
    title: "Frontend engineering",
    description:
      "Building responsive interfaces and application experiences with JavaScript, TypeScript, React, Next.js, HTML, and CSS."
  },
  {
    title: "Backend application work",
    description:
      "Working with server-side application logic, APIs, authentication flows, and the boundaries between clients and services."
  },
  {
    title: "Database engineering",
    description:
      "Designing and working with relational data models and PostgreSQL-backed application data, including Supabase and Neon."
  },
  {
    title: "Infrastructure and integrations",
    description:
      "Connecting application services, managing source-controlled workflows, and deploying projects through platforms such as Vercel."
  },
  {
    title: "AI application development",
    description:
      "Building application experiences around model APIs, user-controlled credentials, and multi-model workflows without assuming every system needs an LLM."
  },
  {
    title: "Product engineering and prototyping",
    description:
      "Turning problem statements into testable software, evaluating trade-offs, and refining the implementation against real constraints."
  }
];

const principles = [
  {
    title: "Understand before expanding",
    description:
      "Clarify the problem and constraints before adding features or infrastructure."
  },
  {
    title: "Make claims earn their place",
    description:
      "A feature is not complete because its interface exists. Verify the underlying behaviour and state the limitations."
  },
  {
    title: "Prefer useful independence",
    description:
      "Choose architecture and tools deliberately. Avoid unnecessary lock-in and artificial complexity."
  },
  {
    title: "Improve through evidence",
    description:
      "Test assumptions, inspect failures, and let what happens influence the next decision."
  }
];

export default function AboutPage() {
  return (
    <main>
      <section className="border-b border-[var(--line)]">
        <div className="mx-auto grid w-full max-w-[var(--page-width)] gap-12 px-[var(--page-gutter)] py-16 sm:py-20 md:grid-cols-[minmax(0,1.15fr)_minmax(240px,0.85fr)] md:items-end md:gap-16 lg:py-28">
          <ScrollReveal>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                About / Independent software builder
              </p>

              <h1 className="mt-6 max-w-4xl text-[clamp(3.2rem,8vw,6.8rem)] font-semibold leading-[0.94] tracking-[-0.075em]">
                I build to understand what works.
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg sm:leading-9">
                I&apos;m an independent software builder interested in how
                useful products and systems are conceived, designed, and
                implemented. My work moves between interfaces, application
                logic, data, integrations, and the decisions that connect
                them.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={100}>
            <aside className="border-y border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                The working loop
              </p>
              <p className="mt-8 text-3xl font-semibold leading-tight tracking-[-0.06em] sm:text-4xl">
                Investigate.
                <span className="block text-[var(--muted)]">Implement.</span>
                <span className="block text-[var(--accent)]">Verify.</span>
                <span className="block">Improve.</span>
              </p>
              <p className="mt-6 text-sm leading-7 text-[var(--muted)]">
                Understand the constraints, build something testable, and
                use evidence—not appearance alone—to decide what comes next.
              </p>
            </aside>
          </ScrollReveal>
        </div>
      </section>

      <section aria-labelledby="journey-heading">
        <div className="mx-auto grid w-full max-w-[var(--page-width)] gap-8 px-[var(--page-gutter)] py-16 sm:py-20 md:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] md:gap-16 lg:py-24">
          <ScrollReveal>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                01 / The journey
              </p>
              <h2
                id="journey-heading"
                className="mt-4 text-3xl font-semibold tracking-[-0.055em] sm:text-4xl"
              >
                Learning by building.
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={80}>
            <div className="space-y-7">
              <article className="grid gap-3 border-t border-[var(--line)] pt-5 sm:grid-cols-[112px_minmax(0,1fr)] sm:gap-6">
                <p className="font-mono text-sm text-[var(--accent)]">2019</p>
                <div>
                  <h3 className="text-lg font-semibold">Exploring programming</h3>
                  <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                    The beginning of my programming journey: learning the
                    fundamentals, exploring how software works, and building
                    an understanding of the tools available.
                  </p>
                </div>
              </article>

              <article className="grid gap-3 border-t border-[var(--line)] pt-5 sm:grid-cols-[112px_minmax(0,1fr)] sm:gap-6">
                <p className="font-mono text-sm text-[var(--accent)]">2021</p>
                <div>
                  <h3 className="text-lg font-semibold">Actively building</h3>
                  <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                    Moving from exploration into sustained implementation:
                    developing independent projects, learning through
                    practical problems, and improving by shipping and
                    evaluating real work.
                  </p>
                </div>
              </article>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="border-y border-[var(--line)] bg-[var(--surface)]">
        <div className="mx-auto grid w-full max-w-[var(--page-width)] gap-8 px-[var(--page-gutter)] py-16 sm:py-20 md:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] md:gap-16 lg:py-24">
          <ScrollReveal>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                02 / Building approach
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.055em] sm:text-4xl">
                Understand the whole system.
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={80}>
            <div className="space-y-5 text-base leading-8 text-[var(--muted)] sm:text-lg sm:leading-9">
              <p>
                An interface is one part of a product. I also consider the
                data behind it, the sequence of actions a person takes, how
                services communicate, and what happens when a dependency
                fails.
              </p>
              <p>
                I prefer to identify the smallest useful version of a
                problem, make its important assumptions testable, and build
                from there. That keeps decisions connected to actual needs
                instead of adding complexity for its own sake.
              </p>
              <p>
                Independent work also means working within constraints.
                Resources, infrastructure, time, and access are not always
                ideal. I try to account for those conditions directly rather
                than designing around an imaginary environment.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section aria-labelledby="capabilities-heading">
        <div className="mx-auto w-full max-w-[var(--page-width)] px-[var(--page-gutter)] py-16 sm:py-20 lg:py-24">
          <ScrollReveal>
            <div className="grid gap-6 border-b border-[var(--line)] pb-7 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-16">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                  03 / Technical capabilities
                </p>
                <h2
                  id="capabilities-heading"
                  className="mt-4 text-3xl font-semibold tracking-[-0.055em] sm:text-4xl"
                >
                  Work across the stack.
                </h2>
              </div>
              <p className="max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-base sm:leading-8">
                These are areas represented in my project work, not
                proficiency scores or claims that every technology is used
                in every project.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-2 grid gap-x-10 md:grid-cols-2">
            {capabilities.map((capability, index) => (
              <ScrollReveal key={capability.title} delayMs={index * 35}>
                <article className="border-b border-[var(--line)] py-6 sm:py-7">
                  <p className="font-mono text-xs text-[var(--accent)]">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight">
                    {capability.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                    {capability.description}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--line)] bg-[var(--surface)]">
        <div className="mx-auto grid w-full max-w-[var(--page-width)] gap-8 px-[var(--page-gutter)] py-16 sm:py-20 md:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] md:gap-16 lg:py-24">
          <ScrollReveal>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                04 / Working philosophy
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.055em] sm:text-4xl">
                Substance over appearance.
              </h2>
            </div>
          </ScrollReveal>

          <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {principles.map((principle, index) => (
              <ScrollReveal key={principle.title} delayMs={index * 35}>
                <article className="grid gap-3 py-5 sm:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] sm:gap-6">
                  <h3 className="text-base font-semibold">
                    {principle.title}
                  </h3>
                  <p className="text-sm leading-7 text-[var(--muted)]">
                    {principle.description}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="direction-heading">
        <div className="mx-auto grid w-full max-w-[var(--page-width)] gap-8 px-[var(--page-gutter)] py-16 sm:py-20 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-16 lg:py-24">
          <ScrollReveal>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                05 / Professional direction
              </p>
              <h2
                id="direction-heading"
                className="mt-4 text-3xl font-semibold tracking-[-0.055em] sm:text-4xl"
              >
                Independent products. Meaningful work.
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={80}>
            <div>
              <p className="text-base leading-8 text-[var(--muted)] sm:text-lg sm:leading-9">
                I&apos;m interested in independent product development,
                technically substantive collaboration, and remote
                opportunities where clear written communication and
                thoughtful implementation matter.
              </p>
              <p className="mt-5 text-sm leading-7 text-[var(--muted)]">
                I prefer written-first communication. An initial conversation
                does not require a phone or video call.
              </p>

              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-4 text-sm">
                <Link
                  href="/work"
                  className="font-medium text-[var(--accent)] hover:underline"
                >
                  Explore the work <span aria-hidden="true">↗</span>
                </Link>
                <Link
                  href="/contact"
                  className="font-medium text-[var(--muted)] hover:text-[var(--foreground)]"
                >
                  Get in touch <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
