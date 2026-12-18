"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const navigation = [
  ["/", "Home"], ["/work", "Work"], ["/open-source", "Open Source"],
  ["/collaborations", "Collaborations"], ["/about", "About"], ["/contact", "Contact"]
] as const;
const changeEvent = "jayjaytgg:theme-change";

export default function Header() {
  const path = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const [theme, setTheme] = useState<string>();

  useEffect(() => {
    function sync() { setTheme(document.documentElement.dataset.theme || "system"); }
    sync();
    window.addEventListener(changeEvent, sync);
    return () => window.removeEventListener(changeEvent, sync);
  }, []);

  useEffect(() => {
    if (menu.current) menu.current.open = false;
  }, [path]);

  const links = navigation.map(([href, label]) => {
    const exact = path === href;
    const parent = href !== "/" && path.startsWith(href + "/");
    return (
      <Link key={href} href={href} aria-current={exact ? "page" : undefined}
        aria-label={parent ? label + ", current section" : undefined}
        className={"inline-flex min-h-11 items-center hover:underline " +
          (exact || parent ? "font-semibold underline decoration-[var(--accent)] decoration-2 underline-offset-8" : "")}
        onClick={event => {
          if (exact && menu.current?.open && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
            menu.current.open = false;
            menu.current.querySelector("summary")?.focus();
          }
        }}>
        {label}
      </Link>
    );
  });

  return (
    <header className="border-b border-[var(--line)]">
      <div className="mx-auto flex min-h-18 max-w-[var(--page-width)] flex-wrap items-center justify-between gap-3 px-[var(--page-gutter)] py-3">
        <Link href="/" aria-label="JAYJAYTGG home" className="border-l-4 border-[var(--accent)] pl-2 font-bold tracking-tight">JAYJAYTGG</Link>
        <nav aria-label="Primary" className="hidden gap-5 text-sm lg:flex">{links}</nav>
        {theme && (
          <select aria-label="Theme" value={theme}
            className="min-h-11 rounded border border-[var(--muted)] bg-[var(--surface)] px-2 text-sm"
            onChange={event => {
              const choice = event.target.value;
              document.documentElement.dataset.theme = choice;
              try { localStorage.setItem("jayjaytgg-theme", choice); } catch { /* Session only. */ }
              window.dispatchEvent(new Event(changeEvent));
            }}>
            <option value="system">System</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        )}
        <details ref={menu} className="w-full lg:hidden" onKeyDown={event => {
          if (event.key === "Escape" && event.currentTarget.open) {
            event.preventDefault();
            event.currentTarget.open = false;
            event.currentTarget.querySelector("summary")?.focus();
          }
        }}>
          <summary className="min-h-11 cursor-pointer py-2 font-medium">Navigation</summary>
          <nav aria-label="Mobile primary" className="grid grid-cols-2 gap-x-3">{links}</nav>
        </details>
      </div>
    </header>
  );
}
