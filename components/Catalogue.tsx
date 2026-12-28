import Link from "next/link";
import { StatusLabel } from "./ui/Editorial";
import { publicProjectRecords } from "../lib/portfolio";
import type { PublicProject } from "../lib/portfolio/public";

export const groups = ([
  ["products", "Products & Platforms"],
  ["systems", "Systems & Infrastructure"],
  ["tools", "Tools & Utilities"],
  ["experiments", "Experiments & Explorations"]
] as const).map(([id, title]) => ({
  id, title, records: publicProjectRecords.filter(project => project.category === title)
})).filter(group => group.records.length);

export function Categories() {
  return (
    <nav className="links" aria-label="Work categories">
      {groups.map(group => <Link key={group.id} href={"/work#" + group.id}>{group.title}</Link>)}
    </nav>
  );
}

export default function Catalogue({ records, featured = false }: {
  records: PublicProject[];
  featured?: boolean;
}) {
  return (
    <div className={featured ? "picks" : undefined}>
      {records.map(project => (
        <article className="entry" key={project.slug} id={project.slug}>
          <div>
            <StatusLabel>{project.statusLabel}</StatusLabel>
            <h3><Link href={"/work/" + project.slug}>{project.name} <span aria-hidden>→</span></Link></h3>
          </div>
          <div>
            <p>{project.shortDescription}</p>
            {project.credit && <small>{project.credit}</small>}
          </div>
        </article>
      ))}
    </div>
  );
}
