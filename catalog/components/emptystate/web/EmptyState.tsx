import type { ReactNode } from "react";

/** A title, one sentence and one action, over three poster shapes on the brand glow. */
export function FEmptyState(props: { title: string; message: string; action?: ReactNode }) {
  const poster = (rotate: number, key: string) => (
    <span key={key} aria-hidden="true" style={{ width: 54, height: 80, borderRadius: "var(--x-radius-thumb)", background: "var(--x-grey-bezel)", transform: `rotate(${rotate}deg)` }} />
  );
  return (
    <section
      style={{
        marginTop: 40,
        padding: 56,
        textAlign: "center",
        border: "1px solid var(--color-line)",
        borderRadius: "var(--radius-card)",
        background: "radial-gradient(ellipse at 50% 0, color-mix(in srgb, var(--color-brand) 18%, transparent), transparent 70%), var(--color-surface-2)",
      }}
    >
      <div style={{ display: "flex", justifyContent: "center", gap: 10, marginBottom: 20 }}>{[poster(-8, "a"), poster(0, "b"), poster(8, "c")]}</div>
      <h2 style={{ fontSize: 22, margin: "0 0 var(--space-2)", color: "var(--color-text-1)" }}>{props.title}</h2>
      <p style={{ color: "var(--color-text-2)", margin: "0 0 20px" }}>{props.message}</p>
      {props.action}
    </section>
  );
}
