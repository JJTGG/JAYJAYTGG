import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StatusLabel } from "../../../components/ui/Editorial";
import ProjectShowcase from "../../../components/ProjectShowcase";
import { projects } from "../../../lib/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug
  }));
}

export async function generateMetadata({
  params
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Project not found",
      robots: {
        index: false,
        follow: false
      }
    };
  }

  const title = `${project.name} — Project Record`;
  const description = project.shortDescription;
  const url = `https://jayjaytgg.vercel.app/work/${project.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: url
    },
    openGraph: {
      title: `${project.name} — JAYJAYTGG`,
      description,
      url,
      type: "website"
    },
    twitter: {
      card: "summary",
      title: `${project.name} — JAYJAYTGG`,
      description
    }
  };
}

const notes = new Map([
  ["trading-tools", ["From risk to position size", "I put position sizing, risk/reward and profit calculations together so I can change one assumption and review the effect on a setup.", "Market data depends on external providers. Missing volume can appear as zero, so check the source before interpreting it."]],
  ["ai-arena", ["One prompt, separate histories", "I keep each model’s conversation independent. When a provider fails, the other responses can still be compared.", "The public version stores provider keys in localStorage and conversation history in sessionStorage. Use your own device."]],
  ["agore", ["Choosing an audience", "I built the experience around signed-in profiles. People can make connections, join a public conversation or move to private communication.", "The beta is for adults. People declare their own age when joining."]],
  ["meayu", ["Starting with the recipient", "I started with a protected place to manage people. Passwordless sign-in separates that workspace from the public introduction.", "Photo uploads, composition, approval and sharing are still in development."]],
  ["craftmish", ["From reading to practice", "I connected technical references with learning paths and a CSS exercise so readers can try a concept as they learn it.", "The current version has no learner accounts or saved progress."]],
  ["testing-ground", ["Keeping experiments separate", "I use an experiment registry to connect each question with a test workflow. For Inalpha, synthetic tests run against disposable TimescaleDB infrastructure.", "Access is restricted. This description covers the workflow only."]],
  ["auren", ["Browsing a fictional collection", "The design exercise follows a shopper from catalogue browsing to an individual product and an enquiry link.", "The products are illustrative. The demo cannot process orders or payments."]],
  ["fake-os", ["A desktop inside a tab", "I used familiar utilities like Notes and Calculator to explore how windows share space in a browser.", "Files and Settings are simulations. The source is available for inspection."]]
]);

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const index = projects.findIndex(item => item.slug === slug);
  const project = projects[index];
  if (!project) notFound();
  const next = projects[(index + 1) % projects.length];
  const note = notes.get(slug);
  const back = "/work#" + slug;

  return (
    <main className="folio study">
      <nav className="links" aria-label="Project navigation">
        <Link href={back}>← Work</Link>
        <a href="#overview">Overview</a>
        {project.live && <a className="interactive" href="#preview">Preview</a>}
        {note && <a href="#record">Development notes</a>}
      </nav>
      <div className="record-intro">
        <header>
          <StatusLabel>{project.status}</StatusLabel>
          <h1>{project.name}</h1>
          <p>{project.shortDescription}</p>
          {project.credit && <strong>{project.credit}</strong>}
          <div className="links">
            {project.live && <a href={project.live}>Visit website ↗</a>}
            {project.source && <a href={project.source}>Source on GitHub ↗</a>}
            {!project.live && !project.source && <a href="#overview">Read about the experiment ↓</a>}
          </div>
        </header>
      </div>
      <section className="chapter" id="overview">
        <h2>{project.type}</h2>
        <p>{project.description}</p>
      </section>
      {project.live && (
        <section id="preview" className="interactive" aria-label="Interactive preview">
          <ProjectShowcase project={{ slug, name: project.name, live: project.live, source: project.source }} />
        </section>
      )}
      {note && (
        <section className="chapter pair" id="record">
          <div><h2>{note[0]}</h2><p>{note[1]}</p></div>
          <div><h2>Current limits</h2><p>{note[2]}</p></div>
        </section>
      )}
      <nav className="links justify-between pb-10" aria-label="Continue browsing">
        <Link href={back}>← Back to work</Link>
        <Link href={"/work/" + next.slug}>Next · {next.name} →</Link>
      </nav>
    </main>
  );
}
