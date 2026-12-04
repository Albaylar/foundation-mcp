import type { ReactNode } from "react";

export type FBannerTone = "error" | "success" | "info";

const mark: Record<FBannerTone, string> = { error: "!", success: "✓", info: "↕" };

/** A message above the page content. An error is announced at once; the mark always sits beside words. */
export function FBanner(props: { tone: FBannerTone; children: ReactNode; actions?: ReactNode }) {
  const color = props.tone === "error" ? "var(--color-danger)" : props.tone === "success" ? "var(--x-dot-live)" : "var(--color-text-2)";
  return (
    <div
      role={props.tone === "error" ? "alert" : "status"}
      style={{
        display: "flex",
        gap: "var(--space-3)",
        alignItems: "center",
        borderRadius: "var(--radius-card)",
        padding: "12px 14px",
        lineHeight: "var(--x-body-line)",
        border: `1px solid ${props.tone === "error" ? "var(--color-danger)" : "var(--color-line)"}`,
        background: "var(--color-surface-2)",
      }}
    >
      <span aria-hidden="true" style={{ color, fontWeight: 800, fontSize: 18 }}>
        {mark[props.tone]}
      </span>
      <span>{props.children}</span>
      {props.actions !== undefined ? <span style={{ marginLeft: "auto", display: "flex", gap: "var(--space-2)" }}>{props.actions}</span> : null}
    </div>
  );
}
