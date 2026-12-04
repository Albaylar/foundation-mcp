import type { KeyboardEvent } from "react";

export type FSwatch = { id: string; hex: string; name: string };

/** One accent color of a fixed list. A radio group: arrow keys move and choose; the chosen swatch is ringed and announced. */
export function FSwatchPicker(props: { label: string; colors: FSwatch[]; value: string | null; onChange: (id: string) => void }) {
  const index = Math.max(0, props.colors.findIndex((c) => c.id === props.value));
  const move = (e: KeyboardEvent<HTMLButtonElement>, to: number) => {
    e.preventDefault();
    const next = props.colors[(to + props.colors.length) % props.colors.length];
    if (next !== undefined) props.onChange(next.id);
  };
  return (
    <div role="radiogroup" aria-label={props.label} style={{ display: "flex", gap: 10, marginTop: 6 }}>
      {props.colors.map((c, i) => {
        const on = c.id === props.value;
        return (
          <button
            key={c.id}
            type="button"
            role="radio"
            aria-checked={on}
            aria-label={c.name}
            tabIndex={i === index ? 0 : -1}
            onClick={() => props.onChange(c.id)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowDown") move(e, i + 1);
              if (e.key === "ArrowLeft" || e.key === "ArrowUp") move(e, i - 1);
            }}
            style={{
              width: 28,
              height: 28,
              borderRadius: "50%",
              border: 0,
              padding: 0,
              background: c.hex,
              outline: on ? "2px solid var(--color-text-1)" : "none",
              outlineOffset: 3,
            }}
          />
        );
      })}
    </div>
  );
}
