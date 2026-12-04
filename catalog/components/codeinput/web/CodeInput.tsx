import { useRef } from "react";

/**
 * The 6-digit code of an authenticator app in separate boxes. Digits only; typing moves on, Backspace moves back,
 * pasting a whole code fills every box. `invalid` turns the boxes red; `message` says why (read at once).
 */
export function FCodeInput(props: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  invalid?: boolean;
  message?: string;
  length?: number;
  autoFocus?: boolean;
}) {
  const length = props.length ?? 6;
  const boxes = useRef<(HTMLInputElement | null)[]>([]);
  const digits = props.value.replace(/\D/g, "").slice(0, length);
  const focus = (i: number) => boxes.current[Math.min(Math.max(i, 0), length - 1)]?.focus();
  const set = (next: string, at: number) => {
    props.onChange(next);
    focus(at);
  };
  return (
    <div>
      <div role="group" aria-label={props.label} style={{ display: "flex", gap: "var(--space-2)" }}>
        {Array.from({ length }, (_, i) => (
          <input
            key={i}
            ref={(el) => {
              boxes.current[i] = el;
            }}
            value={digits[i] ?? ""}
            inputMode="numeric"
            autoComplete={i === 0 ? "one-time-code" : "off"}
            autoFocus={props.autoFocus === true && i === 0}
            maxLength={length}
            aria-label={`${props.label} ${i + 1} / ${length}`}
            aria-invalid={props.invalid === true ? true : undefined}
            onChange={(e) => {
              const typed = e.target.value.replace(/\D/g, "");
              if (typed === "") return set(digits.slice(0, i) + digits.slice(i + 1), i);
              if (typed.length > 1) {
                const all = (digits.slice(0, i) + typed).slice(0, length);
                return set(all, all.length);
              }
              set((digits.slice(0, i) + typed + digits.slice(i + 1)).slice(0, length), i + 1);
            }}
            onKeyDown={(e) => {
              if (e.key === "Backspace" && (digits[i] ?? "") === "") {
                e.preventDefault();
                set(digits.slice(0, Math.max(0, i - 1)) + digits.slice(i), i - 1);
              }
              if (e.key === "ArrowLeft") focus(i - 1);
              if (e.key === "ArrowRight") focus(i + 1);
            }}
            onFocus={(e) => e.target.select()}
            style={{
              width: 52,
              height: 60,
              textAlign: "center",
              fontSize: 26,
              fontWeight: 700,
              borderRadius: "var(--radius-field)",
              border: `1px solid ${props.invalid === true ? "var(--color-danger)" : "var(--color-line)"}`,
              background: "var(--color-surface-2)",
            }}
          />
        ))}
      </div>
      {props.message !== undefined ? (
        <div role="alert" style={{ fontSize: "var(--type-caption-size)", marginTop: "var(--space-1)", lineHeight: "var(--type-caption-line)", color: "var(--color-danger)" }}>
          {props.message}
        </div>
      ) : null}
    </div>
  );
}
