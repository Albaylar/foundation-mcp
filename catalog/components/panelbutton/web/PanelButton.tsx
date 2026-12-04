import type { CSSProperties, ReactNode } from "react";

export type FPanelButtonVariant = "primary" | "secondary" | "quiet" | "destructive";

const look: Record<FPanelButtonVariant, CSSProperties> = {
  primary: { background: "var(--color-brand)", borderColor: "var(--color-brand)", color: "var(--color-on-brand)" },
  secondary: { background: "var(--color-surface-2)", borderColor: "var(--color-line)", color: "var(--color-text-1)" },
  quiet: { background: "transparent", borderColor: "var(--color-line)", color: "var(--color-text-1)" },
  destructive: { background: "var(--color-danger)", borderColor: "var(--color-danger)", color: "var(--color-on-danger)" },
};

/**
 * A 40 px pill (32 px when `small`). While `busy` it is off and says so, so a second click does nothing.
 * A quiet button with `danger` shows its text in the danger color (for "Delete…").
 */
export function FPanelButton(props: {
  variant?: FPanelButtonVariant;
  busy?: boolean;
  disabled?: boolean;
  small?: boolean;
  wide?: boolean; // full width, 48 px: a form's one action
  danger?: boolean;
  type?: "button" | "submit";
  onClick?: () => void;
  children: ReactNode;
}) {
  const variant = props.variant ?? "secondary";
  const off = props.disabled === true || props.busy === true;
  const style: CSSProperties = {
    height: props.wide === true ? 48 : props.small ? 32 : 40,
    width: props.wide === true ? "100%" : undefined,
    padding: "0 18px",
    borderRadius: "var(--radius-pill)",
    border: "1px solid",
    fontWeight: 600,
    fontSize: "var(--x-body-size)",
    whiteSpace: "nowrap",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "var(--space-2)",
    cursor: off ? "default" : "pointer",
    opacity: off ? 0.45 : 1,
    ...look[variant],
    ...(props.danger === true && variant === "quiet" ? { color: "var(--color-danger)" } : {}),
  };
  return (
    <button type={props.type ?? "button"} disabled={off} aria-busy={props.busy === true ? true : undefined} onClick={off ? undefined : props.onClick} style={style}>
      {props.busy === true ? <span aria-hidden="true" style={{ width: 14, height: 14, borderRadius: "50%", border: "2px solid currentColor", borderRightColor: "transparent" }} /> : null}
      {props.children}
    </button>
  );
}
