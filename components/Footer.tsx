import Link from "next/link";

const internalLinks = [
  { label: "Work", href: "/work" },
  { label: "Activity", href: "/activity" },
  { label: "Open Source", href: "/open-source" },
  { label: "Collaborations", href: "/collaborations" },
  { label: "About", href: "/about" },
  { label: "TGG HUB", href: "/tgg-hub" },
  { label: "Contact", href: "/contact" },
  { label: "Partners", href: "/partners" }
];

const externalLinks = [
  { label: "GitHub", href: "https://github.com/JJTGG" },
  { label: "X", href: "https://x.com/JAYJAYTGG" },
  { label: "Telegram", href: "https://t.me/JAYVORTEX_WEB3" }
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--background)]">
      <div className="mx-auto w-full max-w-[var(--page-width)] px-[var(--page-gutter)] py-12 sm:py-16">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:gap-16">
          <div className="max-w-md">
            <Link
              href="/"
              aria-label="JAYJAYTGG home"
              className="inline-flex text-lg font-bold tracking-[-0.05em] transition-colors hover:text-[var(--accent)]"
            >
              JAYJAYTGG
            </Link>
            <p className="mt-5 max-w-sm text-xl font-medium leading-8 tracking-tight sm:text-2xl">
              I build ideas into things that actually exist.
            </p>
            <p className="mt-4 max-w-sm text-sm leading-7 text-[var(--muted)]">
              Independent products, practical tools, and systems at different
              stages of becoming real.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:gap-12">
            <nav aria-label="Footer site navigation">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                Explore
              </h2>
              <ul className="mt-5 space-y-3">
                {internalLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-11 items-center text-sm transition-colors hover:text-[var(--accent)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="External destinations">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                Elsewhere
              </h2>
              <ul className="mt-5 space-y-3">
                {externalLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 text-sm transition-colors hover:text-[var(--accent)]"
                    >
                      {link.label}
                      <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[var(--line)] pt-6 text-xs leading-6 text-[var(--muted)] sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} JAYJAYTGG</p>
          <p>Built independently. Still taking shape.</p>
        </div>
      </div>
    </footer>
  );
}
