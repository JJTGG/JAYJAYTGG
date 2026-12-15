"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Theme = "light" | "dark" | "system";

const THEME_STORAGE_KEY = "jayjaytgg-theme";
const THEME_CHANGE_EVENT = "jayjaytgg:theme-change";

const navigation = [
  { label: "Work", href: "/work" },
  { label: "Activity", href: "/activity" },
  { label: "Open Source", href: "/open-source" },
  { label: "Collaborations", href: "/collaborations" },
  { label: "About", href: "/about" },
  { label: "TGG HUB", href: "/tgg-hub" },
  { label: "Contact", href: "/contact" }
];

function isActiveRoute(pathname: string, href: string) {
  if (pathname === href) return true;

  return href !== "/" && pathname.startsWith(href + "/");
}

function readCurrentTheme(): Theme {
  const current = document.documentElement.dataset.theme;

  if (current === "light" || current === "dark") {
    return current;
  }

  return "system";
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>("system");
  const pathname = usePathname();

  useEffect(() => {
    function syncTheme() {
      setTheme(readCurrentTheme());
    }

    syncTheme();
    window.addEventListener(THEME_CHANGE_EVENT, syncTheme);

    return () => {
      window.removeEventListener(THEME_CHANGE_EVENT, syncTheme);
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    window.addEventListener("keydown", closeOnEscape);

    return () => {
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  function cycleTheme() {
    const nextTheme: Theme =
      theme === "system" ? "light" : theme === "light" ? "dark" : "system";

    document.documentElement.dataset.theme = nextTheme;
    setTheme(nextTheme);

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Keep the selected theme for the current page session.
    }

    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  }

  return (
    <header className="border-b border-[var(--line)] bg-[var(--background)]">
      <div className="mx-auto w-full max-w-[var(--page-width)] px-[var(--page-gutter)]">
        <div className="flex min-h-[76px] items-center justify-between gap-3 sm:gap-4">
          <Link
            href="/"
            className="group flex min-w-0 shrink-0 flex-col leading-tight"
            aria-label="JAYJAYTGG home"
          >
            <span className="text-base font-bold tracking-[-0.04em]">
              JAYJAYTGG
            </span>
            <span className="mt-1 hidden text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--muted)] sm:block">
              Independent builder
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden min-w-0 items-center gap-0.5 lg:flex"
          >
            {navigation.map((item) => {
              const active = isActiveRoute(pathname, item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={"whitespace-nowrap rounded-md px-2 py-2 text-sm transition-colors xl:px-2.5 " + (
                    active
                      ? "bg-[var(--surface)] font-medium text-[var(--foreground)]"
                      : "text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={cycleTheme}
              title={"Current theme: " + theme + ". Activate to change theme."}
              aria-label={"Theme: " + theme + ". Activate to change theme."}
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-md border border-[var(--line)] bg-[var(--surface)] px-2.5 py-2 text-xs font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)] sm:px-3"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                {theme === "light" ? (
                  <>
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
                  </>
                ) : theme === "dark" ? (
                  <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
                ) : (
                  <>
                    <rect x="3" y="4" width="18" height="13" rx="2" />
                    <path d="M8 21h8m-4-4v4" />
                  </>
                )}
              </svg>
              <span className="hidden capitalize sm:inline">{theme}</span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((current) => !current)}
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-[var(--line)] px-3 py-2 text-sm font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)] lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={
                menuOpen
                  ? "Close primary navigation"
                  : "Open primary navigation"
              }
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile primary navigation"
            className="border-t border-[var(--line)] py-3 lg:hidden"
          >
            {navigation.map((item) => {
              const active = isActiveRoute(pathname, item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={"flex min-h-11 items-center rounded-md px-3 py-2 text-sm transition-colors " + (
                    active
                      ? "bg-[var(--surface)] font-medium text-[var(--foreground)]"
                      : "text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
