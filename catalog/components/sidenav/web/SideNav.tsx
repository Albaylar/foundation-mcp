import { useState } from "react";
import type { CSSProperties, ReactNode } from "react";

export type FNavItem = { id: string; label: string; href: string; current: boolean };

const link = (current: boolean): CSSProperties => ({
  display: "block",
  color: current ? "var(--color-text-1)" : "var(--color-text-2)",
  background: current ? "var(--color-surface-2)" : "transparent",
  textDecoration: "none",
  padding: "10px var(--space-3)",
  borderRadius: "var(--radius-field)",
  fontWeight: 600,
});

/**
 * The side navigation of every signed-in page. `folded` (200 % zoom) turns it into a Menu button that opens the same links.
 * `footer` holds who is signed in and how long the session lasts.
 */
export function FSideNav(props: { brand: string; items: FNavItem[]; footer: ReactNode; folded: boolean; menuLabel: string; label: string }) {
  const [open, setOpen] = useState(false);
  const list = (
    <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
      {props.items.map((i) => (
        <li key={i.id}>
          <a href={i.href} aria-current={i.current ? "page" : undefined} style={link(i.current)}>
            {i.label}
          </a>
        </li>
      ))}
    </ul>
  );
  const brand = (
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "var(--space-5)" }}>
      <span
        aria-hidden="true"
        style={{ width: 32, height: 32, borderRadius: 8, background: "var(--color-brand)", color: "var(--color-on-brand)", font: "24px/32px var(--x-font-display)", textAlign: "center" }}
      >
        T
      </span>
      <b style={{ font: "22px/26px var(--x-font-display)", letterSpacing: "0.04em" }}>{props.brand}</b>
    </div>
  );
  if (props.folded) {
    return (
      <nav aria-label={props.label} style={{ padding: "var(--space-3) var(--space-4)" }}>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          style={{ height: 40, padding: "0 18px", borderRadius: "var(--radius-pill)", border: "1px solid var(--color-line)", background: "var(--color-surface-2)", fontWeight: 600 }}
        >
          {props.menuLabel}
        </button>
        {open ? (
          <div style={{ marginTop: "var(--space-3)" }}>
            {list}
            <div style={{ marginTop: "var(--space-3)", color: "var(--color-text-2)", fontSize: "var(--type-caption-size)", lineHeight: "var(--type-caption-line)" }}>{props.footer}</div>
          </div>
        ) : null}
      </nav>
    );
  }
  return (
    <nav
      aria-label={props.label}
      style={{ width: 220, borderRight: "1px solid var(--color-line)", padding: "var(--space-5) var(--space-4)", display: "flex", flexDirection: "column", gap: "var(--space-2)" }}
    >
      {brand}
      {list}
      <div style={{ marginTop: "auto", color: "var(--color-text-2)", fontSize: "var(--type-caption-size)", lineHeight: "var(--type-caption-line)" }}>{props.footer}</div>
    </nav>
  );
}
