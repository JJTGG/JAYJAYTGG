import type { Metadata } from "next";
import Link from "next/link";
import { featuredProjectRecords, contributions, collaborations } from "../lib/portfolio";
import Catalogue, { Categories } from "../components/Catalogue";
import { ActionLink, PageIntro, SectionHeading } from "../components/ui/Editorial";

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
      <section className="home-intro" aria-label="Introduction">
        <div className="folio">
          <PageIntro title="JAYJAYTGG" eyebrow="Independent software development"
            description="My work spans products, technical systems, developer tools and experiments.">
            <p className="home-lead">I build software. I explore ideas.</p>
            <div className="ui-actions">
              <ActionLink href="/work">Explore my work</ActionLink>
              <ActionLink href="/open-source" variant="secondary">Open source</ActionLink>
            </div>
          </PageIntro>
        </div>
      </section>
      <div className="folio">
        <section className="chapter" id="selected-work" aria-labelledby="selected-work-heading">
          <SectionHeading id="selected-work-heading" title="Selected work">
            <Link href="/work">All work →</Link>
          </SectionHeading>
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
            {process.env.VERCEL_ENV === "preview" && process.env.AI_VISITOR_ASSISTANT_ENABLED === "true" &&
              <Link href="/assistant">Portfolio assistant</Link>}
            <Link href="/contact">Get in touch →</Link>
          </div>
        </section>
      </div>
    </main>
  );
}
