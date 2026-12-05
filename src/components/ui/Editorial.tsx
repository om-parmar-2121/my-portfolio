import type { ReactNode } from "react";

export function ButtonLink({ href, children, primary = false }: { href: string; children: ReactNode; primary?: boolean }) {
  return <a className={"ui-button " + (primary ? "ui-button-primary" : "ui-button-secondary")} href={href}>{children}</a>;
}

export function Label({ children }: { children: ReactNode }) {
  return <p className="editorial-label">{children}</p>;
}

export function SectionTitle({ id, children, aside }: { id: string; children: ReactNode; aside?: ReactNode }) {
  return (
    <div className="editorial-section-heading" data-section-reveal>
      <h2 className="editorial-display" id={id}>{children}</h2>
      {aside}
    </div>
  );
}
