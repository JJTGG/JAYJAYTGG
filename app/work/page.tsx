import type { Metadata } from "next";
import Link from "next/link";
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
      <header className="chapter">
        <h1>Work</h1>
        <p>Explore what I build, from tools I use to plan trades to experiments with desktop interfaces in the browser.</p>
        <Categories />
      </header>
      {groups.map(group => (
        <section key={group.id} id={group.id} className="chapter">
          <h2 className="mb-6">{group.title}</h2>
          <Catalogue records={group.records} />
        </section>
      ))}
    </main>
  );
}
