import Link from "next/link";

import { primaryNavigation, secondaryNavigation } from "../lib/portfolio/navigation";

const externalLinks = [
  { label: "GitHub", href: "https://github.com/JJTGG" },
  { label: "X", href: "https://x.com/JAYJAYTGG" },
  { label: "Telegram", href: "https://t.me/JAYVORTEX_WEB3" }
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--background)]">
      <div className="mx-auto w-full max-w-[var(--page-width)] px-[var(--page-gutter)] py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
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

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 sm:gap-8">
            <nav aria-label="Footer primary">
              <h2 className="shell-footer-label">
                Explore
              </h2>
              <ul className="mt-3">
                {primaryNavigation.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="shell-footer-link"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Footer secondary">
              <h2 className="shell-footer-label">More</h2>
              <ul className="mt-3">
                {secondaryNavigation.map(({ href, label }) => (
                  <li key={href}><Link href={href} className="shell-footer-link">{label}</Link></li>
                ))}
                <li><Link href="/search" className="shell-footer-link">Search</Link></li>
              </ul>
            </nav>

            <nav aria-label="External destinations">
              <h2 className="shell-footer-label">
                Elsewhere
              </h2>
              <ul className="mt-3">
                {externalLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shell-footer-link"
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
