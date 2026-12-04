import { useId } from "react";
import type { CSSProperties } from "react";

export type FFieldTone = "default" | "over" | "bad";

/**
 * A labeled text field. With `counter` it shows "n / max"; `tone` "over" (past the limit) and "bad" (a value that is no longer
 * allowed) turn the border and the count red and say why in `message`. Over the limit never blocks typing or saving.
 * `badge` is the short word that replaces the count for "bad" (for example "No longer listed").
 */
export function FCountedField(props: {
  label: string;
  value: string;
  onChange?: (value: string) => void;
  counter?: { text: string };
  badge?: string;
  message?: string;
  tone?: FFieldTone;
  multiline?: boolean;
  type?: "text" | "email" | "password" | "number" | "datetime-local";
  autoComplete?: string;
  readOnly?: boolean;
  rows?: number;
  minHeight?: number;
}) {
  const id = useId();
  const messageId = `${id}-m`;
  const countId = `${id}-c`;
  const describedBy = [props.counter !== undefined || props.badge !== undefined ? countId : null, props.message !== undefined ? messageId : null].filter((x) => x !== null).join(" ");
  const tone = props.tone ?? "default";
  const flagged = tone !== "default";
  const control: CSSProperties = {
    width: "100%",
    background: "var(--color-surface)",
    border: `1px solid ${flagged ? "var(--color-danger)" : "var(--color-line)"}`,
    borderRadius: "var(--radius-field)",
    padding: "10px var(--space-3)",
    fontSize: "var(--x-body-size)",
    lineHeight: "var(--x-body-line)",
    minHeight: props.minHeight ?? (props.multiline === true ? 64 : 42),
    resize: props.multiline === true ? "vertical" : undefined,
  };
  const shared = {
    id,
    value: props.value,
    readOnly: props.readOnly === true,
    "aria-invalid": flagged ? true : undefined,
    "aria-describedby": describedBy === "" ? undefined : describedBy,
    onChange: (e: { target: { value: string } }) => props.onChange?.(e.target.value),
    style: control,
  };
  return (
    <div style={{ marginBottom: "var(--space-3)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "var(--type-caption-size)", color: "var(--color-text-2)", marginBottom: "var(--space-1)" }}>
        <label htmlFor={id}>{props.label}</label>
        {props.counter !== undefined || props.badge !== undefined ? (
          <span id={countId} style={flagged ? { color: "var(--color-danger)", fontWeight: 700 } : undefined}>
            {props.badge ?? props.counter?.text}
          </span>
        ) : null}
      </div>
      {props.multiline === true ? (
        <textarea {...shared} rows={props.rows ?? 3} />
      ) : (
        <input {...shared} type={props.type ?? "text"} autoComplete={props.autoComplete} />
      )}
      {props.message !== undefined ? (
        <div id={messageId} style={{ fontSize: "var(--type-caption-size)", marginTop: "var(--space-1)", lineHeight: "var(--type-caption-line)", color: flagged ? "var(--color-danger)" : "var(--color-text-2)" }}>
          {props.message}
        </div>
      ) : null}
    </div>
  );
}
