import { useEffect, useId, useRef } from "react";
import type { KeyboardEvent, ReactNode } from "react";

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * A confirmation over the page. Focus moves into it, Tab stays inside it, Escape calls `onClose` (when given), and focus
 * returns to where it was when it closes. `busy` keeps Escape from closing it while a call runs.
 */
export function FDialog(props: { title: string; envTag?: ReactNode; children: ReactNode; actions: ReactNode; onClose?: () => void; busy?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();
  useEffect(() => {
    const before = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const first = ref.current?.querySelector<HTMLElement>(FOCUSABLE);
    (first ?? ref.current)?.focus();
    return () => before?.focus();
  }, []);
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape" && props.onClose !== undefined && props.busy !== true) {
      e.stopPropagation();
      props.onClose();
      return;
    }
    if (e.key !== "Tab" || ref.current === null) return;
    const items = [...ref.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
    const first = items[0];
    const last = items[items.length - 1];
    if (first === undefined || last === undefined) {
      e.preventDefault();
      return;
    }
    const active = document.activeElement;
    if (e.shiftKey && (active === first || active === ref.current)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && active === last) {
      e.preventDefault();
      first.focus();
    }
  };
  return (
    <div style={{ position: "fixed", inset: 0, background: "var(--x-scrim)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 5 }}>
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onKeyDown={onKeyDown}
        style={{
          width: 520,
          maxWidth: "calc(100vw - 32px)",
          maxHeight: "calc(100vh - 32px)",
          overflow: "auto",
          background: "var(--color-surface-2)",
          border: "1px solid var(--color-line)",
          borderRadius: "var(--radius-media)",
          padding: "var(--space-5)",
          boxShadow: "var(--x-shadow-dialog)",
        }}
      >
        <h3 id={titleId} style={{ margin: "0 0 var(--space-2)", fontSize: 22, lineHeight: "28px" }}>
          {props.title}
        </h3>
        {props.envTag !== undefined ? <div style={{ marginBottom: "var(--space-3)" }}>{props.envTag}</div> : null}
        <div style={{ color: "var(--color-text-2)", lineHeight: "21px" }}>{props.children}</div>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: "var(--space-2)", marginTop: "var(--space-4)" }}>{props.actions}</div>
      </div>
    </div>
  );
}

/** The review check of a publish: a real checkbox with the sentence as its label. */
export function FReviewCheck(props: { checked: boolean; onChange: (checked: boolean) => void; disabled?: boolean; children: ReactNode }) {
  return (
    <label
      style={{
        display: "flex",
        gap: 10,
        alignItems: "flex-start",
        background: "var(--color-surface)",
        border: "1px solid var(--color-line)",
        borderRadius: "var(--radius-field)",
        padding: "var(--space-3)",
        marginTop: "var(--space-2)",
        lineHeight: "var(--x-body-line)",
        color: "var(--color-text-1)",
      }}
    >
      <input
        type="checkbox"
        checked={props.checked}
        disabled={props.disabled === true}
        onChange={(e) => props.onChange(e.target.checked)}
        style={{ width: 20, height: 20, marginTop: 1, accentColor: "var(--color-brand)", flex: "none" }}
      />
      <span>{props.children}</span>
    </label>
  );
}

/** Every reason a publish was refused, each with the field it concerns. */
export function FReasonList(props: { reasons: { id: string; text: string; where: string }[] }) {
  return (
    <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
      {props.reasons.map((r) => (
        <li
          key={r.id}
          style={{
            background: "var(--color-surface)",
            border: "1px solid var(--color-line)",
            borderLeft: "3px solid var(--color-danger)",
            borderRadius: "var(--radius-field)",
            padding: "10px var(--space-3)",
            lineHeight: "var(--x-body-line)",
            color: "var(--color-text-1)",
          }}
        >
          {r.text}
          <small style={{ display: "block", color: "var(--color-text-2)", fontSize: 12 }}>{r.where}</small>
        </li>
      ))}
    </ul>
  );
}
