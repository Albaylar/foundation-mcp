import type { KeyboardEvent } from "react";

export type FSegment = { id: string; label: string; fill?: string }; // `fill`: a color variable for the chosen segment (an environment)

/** Two or three exclusive choices as a radio group; arrow keys move and choose. */
export function FSegmentedControl(props: { label: string; options: FSegment[]; value: string; onChange: (id: string) => void }) {
  const index = Math.max(0, props.options.findIndex((o) => o.id === props.value));
  const move = (e: KeyboardEvent<HTMLButtonElement>, to: number) => {
    e.preventDefault();
    const next = props.options[(to + props.options.length) % props.options.length];
    if (next !== undefined) props.onChange(next.id);
  };
  return (
    <div
      role="radiogroup"
      aria-label={props.label}
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${props.options.length}, 1fr)`,
        gap: 6,
        background: "var(--color-surface-2)",
        border: "1px solid var(--color-line)",
        borderRadius: "var(--radius-card)",
        padding: 5,
      }}
    >
      {props.options.map((o, i) => {
        const on = o.id === props.value;
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={i === index ? 0 : -1}
            onClick={() => props.onChange(o.id)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowDown") move(e, i + 1);
              if (e.key === "ArrowLeft" || e.key === "ArrowUp") move(e, i - 1);
            }}
            style={{
              padding: 10,
              border: 0,
              borderRadius: "var(--radius-field)",
              fontWeight: 700,
              background: on ? (o.fill ?? "var(--color-text-1)") : "transparent",
              color: on ? (o.fill !== undefined ? "var(--color-on-brand)" : "var(--color-surface)") : "var(--color-text-2)",
            }}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
