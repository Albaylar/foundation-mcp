import type { ReactNode } from "react";

export type FPillStatus = "live" | "scheduled" | "draft" | "ended" | "down" | "neutral";

const dot: Record<FPillStatus, string> = {
  live: "var(--x-dot-live)",
  scheduled: "var(--color-env-development)",
  draft: "var(--color-text-2)",
  ended: "var(--x-dot-ended)",
  down: "var(--color-danger)",
  neutral: "var(--color-text-2)",
};

/** A small capsule of plain information. With `status` it carries a dot; the words always say the state too. */
export function FPill(props: { status?: FPillStatus; children: ReactNode }) {
  return (
    <span
      style={{
        whiteSpace: "nowrap",
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        border: "1px solid var(--color-line)",
        borderRadius: "var(--radius-pill)",
        padding: "4px 10px",
        fontSize: "var(--type-caption-size)",
        fontWeight: 600,
        background: "var(--color-surface-2)",
        color: "var(--color-text-1)",
      }}
    >
      {props.status !== undefined ? <span aria-hidden="true" style={{ width: 8, height: 8, borderRadius: "50%", background: dot[props.status] }} /> : null}
      {props.children}
    </span>
  );
}
