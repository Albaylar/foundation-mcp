import type { ReactNode } from "react";

/** One line at the bottom of the page, announced politely. It does not take focus. */
export function FToast(props: { children: ReactNode }) {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        position: "fixed",
        bottom: 28,
        left: "50%",
        transform: "translateX(-50%)",
        background: "var(--x-grey-bezel)",
        border: "1px solid var(--color-line)",
        borderRadius: "var(--radius-pill)",
        padding: "10px 18px",
        fontWeight: 600,
        boxShadow: "var(--x-shadow-toast)",
        zIndex: 4,
        whiteSpace: "nowrap",
      }}
    >
      {props.children}
    </div>
  );
}
