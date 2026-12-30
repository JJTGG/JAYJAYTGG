import Link from "next/link";
import type { ReactNode } from "react";

export function ActionLink({ href, children, variant = "primary" }: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
}) {
  return <Link href={href} className={`ui-action ui-action--${variant}`}>{children}</Link>;
}

export function PageIntro({ title, description, eyebrow, children }: {
  title: string;
  description: string;
  eyebrow?: string;
  children?: ReactNode;
}) {
  return (
    <header className="ui-page-intro">
      {eyebrow && <p className="ui-eyebrow">{eyebrow}</p>}
      <h1>{title}</h1>
      <p className="ui-intro-description">{description}</p>
      {children}
    </header>
  );
}

export function SectionHeading({ id, title, children }: {
  id?: string;
  title: string;
  children?: ReactNode;
}) {
  return <div className="ui-section-heading"><h2 id={id}>{title}</h2>{children}</div>;
}

export function StatusLabel({ children }: { children: ReactNode }) {
  return <span className="notation">{children}</span>;
}
