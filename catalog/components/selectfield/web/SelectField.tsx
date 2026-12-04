import { useId } from "react";

export type FSelectOption = { value: string; label: string };

/**
 * A labeled dropdown of a fixed list. A value that is no longer on the list stays selected, marked in red with `badge` and
 * `message` (the caller adds it as an option), so it is never dropped silently.
 */
export function FSelectField(props: {
  label: string;
  value: string;
  options: FSelectOption[];
  onChange: (value: string) => void;
  placeholder?: string; // the empty choice, when no value is chosen yet
  badge?: string;
  message?: string;
  bad?: boolean;
}) {
  const id = useId();
  const messageId = `${id}-m`;
  const badId = `${id}-b`;
  const describedBy = [props.badge !== undefined ? badId : null, props.message !== undefined ? messageId : null].filter((x) => x !== null).join(" ");
  return (
    <div style={{ marginBottom: "var(--space-3)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "var(--type-caption-size)", color: "var(--color-text-2)", marginBottom: "var(--space-1)" }}>
        <label htmlFor={id}>{props.label}</label>
        {props.badge !== undefined ? (
          <span id={badId} style={{ color: "var(--color-danger)", fontWeight: 700 }}>
            {props.badge}
          </span>
        ) : null}
      </div>
      <select
        id={id}
        value={props.value}
        aria-invalid={props.bad === true ? true : undefined}
        aria-describedby={describedBy === "" ? undefined : describedBy}
        onChange={(e) => props.onChange(e.target.value)}
        style={{
          width: "100%",
          background: "var(--color-surface)",
          border: `1px solid ${props.bad === true ? "var(--color-danger)" : "var(--color-line)"}`,
          borderRadius: "var(--radius-field)",
          padding: "10px var(--space-3)",
          fontSize: "var(--x-body-size)",
          lineHeight: "var(--x-body-line)",
          minHeight: 42,
        }}
      >
        {props.placeholder !== undefined ? <option value="">{props.placeholder}</option> : null}
        {props.options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {props.message !== undefined ? (
        <div id={messageId} style={{ fontSize: "var(--type-caption-size)", marginTop: "var(--space-1)", lineHeight: "var(--type-caption-line)", color: props.bad === true ? "var(--color-danger)" : "var(--color-text-2)" }}>
          {props.message}
        </div>
      ) : null}
    </div>
  );
}
