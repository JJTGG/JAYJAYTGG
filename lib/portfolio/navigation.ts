export const primaryNavigation = [
  { href: "/", label: "Home", description: "Introduction and selected work" },
  { href: "/work", label: "Work", description: "Projects, products and experiments" },
  { href: "/open-source", label: "Open Source", description: "Repositories and contributions" },
  { href: "/collaborations", label: "Collaborations", description: "Shared work and attribution" },
  { href: "/about", label: "About", description: "Identity and engineering approach" },
  { href: "/contact", label: "Contact", description: "Direct contact channels" }
] as const;

export const secondaryNavigation = [
  { href: "/activity", label: "Activity", description: "Development and contribution milestones" },
  { href: "/partners", label: "Partners", description: "Partner relationships and disclosures" },
  { href: "/tgg-hub", label: "TGG HUB", description: "Organisation and ecosystem" }
] as const;

export const siteNavigation = [...primaryNavigation, ...secondaryNavigation];
export type NavigationDestination = typeof siteNavigation[number];

export function navigationState(pathname: string, href: string) {
  if (pathname === href) return "page";
  if (href !== "/" && pathname.startsWith(href + "/")) return "location";
  return undefined;
}

// EP-03: deterministic navigation lookup; project/content search belongs to EP-09.
export function normalizeNavigationQuery(value: unknown) {
  return typeof value === "string" ? value.slice(0, 120).trim() : "";
}

export function findNavigation(value: unknown): NavigationDestination[] {
  const query = normalizeNavigationQuery(value).toLowerCase();
  if (!query) return [...siteNavigation];
  const words = query.split(/\s+/);
  return siteNavigation.filter(({ label, description, href }) => {
    const text = (label + " " + description + " " + href).toLowerCase();
    return words.every(word => text.includes(word));
  });
}
