import type { CSSProperties } from "react";

export type FEnvironment = "production" | "development";

const fill = (env: FEnvironment): string => (env === "production" ? "var(--color-env-production)" : "var(--color-env-development)");

const band: CSSProperties = {
  height: 36,
  display: "flex",
  alignItems: "center",
  gap: "var(--space-3)",
  padding: "0 var(--space-5)",
  fontWeight: 700,
  letterSpacing: "0.04em",
  fontSize: "var(--type-caption-size)",
  color: "var(--color-on-brand)",
};

/** The full-width band on every signed-in page: the environment's name and one plain sentence. */
export function FEnvBar(props: { env: FEnvironment; name: string; sentence: string }) {
  return (
    <div role="region" aria-label={props.name} style={{ ...band, background: fill(props.env) }}>
      <span aria-hidden="true" style={{ width: 10, height: 10, borderRadius: "50%", background: "var(--color-on-brand)" }} />
      <span>{props.name}</span>
      <span style={{ marginLeft: "auto", fontWeight: 600, letterSpacing: 0 }}>{props.sentence}</span>
    </div>
  );
}

/** The same name in a small tag, inside every confirmation. */
export function FEnvTag(props: { env: FEnvironment; name: string }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "var(--space-2)",
        fontWeight: 700,
        fontSize: "var(--type-caption-size)",
        padding: "4px 10px",
        borderRadius: "var(--radius-field)",
        color: "var(--color-on-brand)",
        background: fill(props.env),
      }}
    >
      {props.name}
    </span>
  );
}
