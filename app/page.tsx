import type { Metadata } from "next";
import Link from "next/link";
import { featuredProjectRecords, contributions, collaborations } from "../lib/portfolio";
import Catalogue, { Categories } from "../components/Catalogue";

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

export default function Home() {
  return (
    <main>
      <section className="border-b border-[var(--line)]">
        <div className="mx-auto grid w-full max-w-[var(--page-width)] gap-5 px-[var(--page-gutter)] py-6 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:items-center md:gap-10 md:py-12">
          <div className="min-w-0">
            <p className="mb-5 font-mono text-sm text-[var(--muted)]">Independent software development</p>
            <h1 className="text-[clamp(2.15rem,5.25vw,4.05rem)] font-bold tracking-tight">
              I build software.
              <span className="block text-[var(--accent)]">I explore ideas.</span>
            </h1>
            <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-[var(--muted)]">
              I’m JAYJAYTGG. My work spans products, technical systems, developer tools and experiments.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link href="/work" className="inline-flex min-h-12 items-center rounded bg-[var(--accent)] px-5 font-semibold text-[color:var(--on-accent)] hover:bg-[var(--accent-strong)]">Explore my work</Link>
              <Link href="/open-source" className="inline-flex min-h-12 items-center font-medium text-[var(--accent)] hover:underline">Open source</Link>
            </div>
          </div>
          <div className="home-landmark" aria-hidden="true" />
        </div>
      </section>
      <div className="folio">
        <section className="chapter">
          <div className="flex flex-wrap justify-between items-center gap-3 mb-7">
            <h2>Selected work</h2>
            <Link href="/work">All work →</Link>
          </div>
          <Catalogue records={[...featuredProjectRecords].sort((a,b) =>
            Number(b.slug === "trading-tools") - Number(a.slug === "trading-tools")
          )} featured />
          <Categories />
        </section>
        <section className="chapter pair">
          <div>
            <h2>Open source</h2>
            <p>For Inalpha, I proposed an accounting contract and wrote an integration test that checks candidate lookups within a single run.</p>
            <a href={contributions[0].pullRequestUrl}>Inalpha · Merged pull request #257 ↗</a>
          </div>
          <div>
            <h2>Collaborations</h2>
            <p>I designed and built the website for Beyond the Page. Sofiyah Bakare owns the story and the creative work.</p>
            <Link href={"/collaborations/" + collaborations[0].slug}>Beyond the Page →</Link>
          </div>
        </section>
        <section className="chapter">
          <h2>How I work</h2>
          <p>I like to start with a specific question. What changes when two models answer the same prompt? How does a different stop distance affect position size? Building a small tool lets me try it myself.</p>
          <div className="links">
            <Link href="/about">About me</Link>
            <Link href="/activity">Activity</Link>
            <Link href="/tgg-hub">TGG HUB</Link>
            <Link href="/world">My world is still taking shape</Link>
            {process.env.VERCEL_ENV === "preview" && process.env.AI_VISITOR_ASSISTANT_ENABLED === "true" &&
              <Link href="/assistant">Portfolio assistant</Link>}
            <Link href="/contact">Get in touch →</Link>
          </div>
        </section>
      </div>
    </main>
  );
}
