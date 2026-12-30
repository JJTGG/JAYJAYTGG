import type { Metadata } from "next";
import { PageIntro, SectionHeading } from "../../components/ui/Editorial";
import Catalogue, { Categories, groups } from "../../components/Catalogue";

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

export default function Work() {
  return (
    <main className="folio">
      <PageIntro title="Work" description="Explore what I build, from tools I use to plan trades to experiments with desktop interfaces in the browser.">
        <Categories />
      </PageIntro>
      {groups.map(group => (
        <section key={group.id} id={group.id} className="chapter">
          <SectionHeading title={group.title} />
          <Catalogue records={group.records} />
        </section>
      ))}
    </main>
  );
}
