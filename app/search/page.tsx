import type { Metadata } from "next";
import Link from "next/link";
import { findNavigation, normalizeNavigationQuery } from "../../lib/portfolio/navigation";
import { PageIntro } from "../../components/ui/Editorial";

export const metadata: Metadata = {
  title: "Search",
  description: "Find portfolio pages by name or subject.",
  robots: { index: false, follow: true }
};

export default async function SearchPage({ searchParams }: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const query = normalizeNavigationQuery((await searchParams).q);
  const results = findNavigation(query);
  return (
    <main className="folio">
      <PageIntro title="Search" description="Find your way around the portfolio." />
      <form className="site-search-form" action="/search" method="get" role="search">
        <label htmlFor="site-search-query">Search pages</label>
        <div>
          <input id="site-search-query" type="search" name="q" defaultValue={query} maxLength={120} placeholder="Try work or contributions" />
          <button type="submit" className="ui-action ui-action--primary">Search</button>
        </div>
      </form>
      <section className="chapter" aria-labelledby="search-results">
        <h2 id="search-results">{query ? "Results" : "Browse pages"}</h2>
        {results.length ? (
          <ul className="site-search-results">
            {results.map(({ href, label, description }) => (
              <li key={href}>
                <Link href={href}>{label}</Link>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p>No pages matched your search. Try a different term or <Link href="/search">browse all pages</Link>.</p>
        )}
      </section>
    </main>
  );
}
