import type { ReactNode } from "react";

/** A surface card with a small capital heading: the editor's and the legal texts' blocks. */
export function FPanelCard(props: { title?: string; headingLevel?: 2 | 3; children: ReactNode }) {
  const Heading = props.headingLevel === 3 ? "h3" : "h2";
  return (
    <section
      aria-label={props.title}
      style={{ background: "var(--color-surface-2)", border: "1px solid var(--color-line)", borderRadius: "var(--radius-card)", padding: "var(--space-4) var(--space-5)" }}
    >
      {props.title !== undefined ? (
        <Heading
          style={{
            fontSize: "var(--type-caption-size)",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: "var(--color-text-2)",
            margin: "0 0 var(--space-3)",
            fontWeight: 700,
          }}
        >
          {props.title}
        </Heading>
      ) : null}
      {props.children}
    </section>
  );
}
