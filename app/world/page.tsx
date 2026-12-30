import Link from "next/link";

export const metadata = { title: "World", description: "How my projects and experiments connect." };

export default function WorldPage() {
  return (
    <main className="mx-auto max-w-3xl px-[var(--page-gutter)] py-20">
      <Link className="underline" href="/">Return home</Link>
      <h1 className="mt-12 text-5xl font-semibold tracking-tight">Still taking shape.</h1>
      <p className="mt-8 text-xl">I’m tracing the connections between my projects, experiments and contributions.</p>
      <p className="mt-5">In <Link className="underline" href="/work/trading-tools">Trading Tools</Link>,
        I bring research and planning into one workspace. In my <Link className="underline" href="/open-source/inalpha-pr-257">Inalpha contribution</Link>,
        I explored how to define and test an accounting rule. Both grew out of a question I keep coming back to.
        How can I make a decision easier to check?</p>
      <Link className="mt-10 inline-block text-[var(--accent)] underline" href="/work">Explore my work</Link>
    </main>
  );
}
