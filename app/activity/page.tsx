import Link from "next/link";
import { contributions } from "../../lib/portfolio";

export const metadata = { title: "Activity", description: "Selected milestones from my work." };

export default function ActivityPage() {
  return (
    <main className="mx-auto max-w-4xl px-[var(--page-gutter)] py-16">
      <h1 className="mb-12 text-5xl font-semibold tracking-tight">Activity</h1>
      {contributions.map(item => (
        <article key={item.slug} className="grid gap-4 border-t border-[var(--line)] py-8 md:grid-cols-[12rem_1fr]">
          <time className="font-mono text-[var(--muted)]" dateTime={item.mergedAt}>{item.mergedAt}</time>
          <div>
            <h2 className="text-2xl font-medium">{item.projectName} merged my contribution</h2>
            <p className="my-4">{item.summary}</p>
            <Link className="text-[var(--accent)] underline" href={"/open-source/" + item.slug}>Read about my contribution</Link>
          </div>
        </article>
      ))}
      {!contributions.length && <p>I haven’t published any updates yet.</p>}
      <Link className="mt-8 inline-block underline" href="/work">Explore my work</Link>
    </main>
  );
}
