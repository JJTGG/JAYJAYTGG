"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  primaryNavigation, secondaryNavigation, navigationState,
  type NavigationDestination
} from "../lib/portfolio/navigation";

const changeEvent = "jayjaytgg:theme-change";
const themes = ["system", "light", "dark"] as const;
type Theme = typeof themes[number];

export default function Header({ assistantEnabled = false }: { assistantEnabled?: boolean }) {
  const path = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const [theme, setTheme] = useState<Theme>();

  useEffect(() => {
    function sync() {
      const value = document.documentElement.dataset.theme;
      setTheme(themes.find(option => option === value) ?? "system");
    }
    sync();
    window.addEventListener(changeEvent, sync);
    return () => window.removeEventListener(changeEvent, sync);
  }, []);

  useEffect(() => {
    if (menu.current) menu.current.open = false;
  }, [path]);

  function closeMenu() {
    if (!menu.current?.open) return;
    menu.current.querySelector("summary")?.focus();
    menu.current.open = false;
  }

  function links(destinations: readonly NavigationDestination[], mobile = false) {
    return destinations.map(({ href, label }) => (
      <li key={href}>
        <Link href={href} aria-current={navigationState(path, href)}
          className="shell-nav-link"
          onClick={mobile ? event => {
            if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0) closeMenu();
          } : undefined}>
          {label}
        </Link>
      </li>
    ));
  }

  return (
    <header className="site-shell">
      <div className="shell-inner">
        <div className="shell-top">
          <Link href="/" aria-label="JAYJAYTGG home" className="shell-brand">JAYJAYTGG</Link>
          <div className="shell-utilities">
            <Link href="/search" aria-current={path === "/search" ? "page" : undefined} className="shell-control">
              <span className="shell-search-icon" aria-hidden="true" /> Search
            </Link>
            {assistantEnabled && (
              <Link href="/assistant" aria-current={path === "/assistant" ? "page" : undefined} className="shell-control shell-assistant">Assistant</Link>
            )}
            {theme ? (
              <label className="shell-theme">
                <span className="sr-only">Theme</span>
                <select value={theme} className="shell-control"
                  onChange={event => {
                    const choice = themes.find(option => option === event.target.value) ?? "system";
                    document.documentElement.dataset.theme = choice;
                    setTheme(choice);
                    try { localStorage.setItem("jayjaytgg-theme", choice); } catch { /* Session only. */ }
                    window.dispatchEvent(new Event(changeEvent));
                  }}>
                  <option value="system">System</option>
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                </select>
              </label>
            ) : <span className="shell-theme-placeholder" aria-hidden="true" />}
          </div>
        </div>
        <div className="shell-desktop">
          <nav aria-label="Primary"><ul>{links(primaryNavigation)}</ul></nav>
          <nav aria-label="Secondary"><ul>{links(secondaryNavigation)}</ul></nav>
        </div>
        <details ref={menu} className="shell-mobile" onKeyDown={event => {
          if (event.key === "Escape" && event.currentTarget.open) {
            event.preventDefault();
            closeMenu();
          }
        }}>
          <summary className="shell-menu-toggle">Menu</summary>
          <nav aria-label="Mobile primary"><ul>{links(primaryNavigation, true)}</ul></nav>
          <nav aria-label="Mobile secondary"><ul>{links(secondaryNavigation, true)}</ul></nav>
        </details>
      </div>
    </header>
  );
}
