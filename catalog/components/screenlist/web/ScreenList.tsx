import type { KeyboardEvent } from "react";
import { useState } from "react";

export type FScreenRow = {
  key: string;
  title: string;
  kind: string;
  thumb?: string | null;
  selected: boolean;
  notListed?: boolean; // marked red, with `kind` saying why
  fixed?: boolean; // the opening comes from the card: it can be neither moved nor removed
};

/**
 * The funnel's screens in order. Choose a row to open it; drag it, or press Alt with an arrow key, to move it.
 * `onMove(from, to)` gets list positions; fixed rows are never moved.
 */
export function FScreenList(props: {
  label: string;
  rows: FScreenRow[];
  onSelect: (key: string) => void;
  onMove: (from: number, to: number) => void;
  addLabel: string;
  onAdd: () => void;
}) {
  const [dragging, setDragging] = useState<number | null>(null);
  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (!e.altKey) return;
    const to = e.key === "ArrowUp" ? i - 1 : e.key === "ArrowDown" ? i + 1 : null;
    if (to === null) return;
    e.preventDefault();
    const target = props.rows[to];
    if (target !== undefined && props.rows[i]?.fixed !== true && target.fixed !== true) props.onMove(i, to);
  };
  return (
    <div>
      <ul aria-label={props.label} style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 6 }}>
        {props.rows.map((r, i) => (
          <li
            key={r.key}
            draggable={r.fixed !== true}
            onDragStart={() => setDragging(i)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              if (dragging !== null && dragging !== i && r.fixed !== true) props.onMove(dragging, i);
              setDragging(null);
            }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              background: "var(--color-surface)",
              border: `1px solid ${r.notListed === true ? "var(--color-danger)" : r.selected ? "var(--color-brand-strong)" : "var(--color-line)"}`,
              borderRadius: "var(--radius-field)",
              minHeight: 56,
              padding: "0 var(--space-2)",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: 28,
                height: 40,
                borderRadius: "var(--x-radius-thumb)",
                flex: "none",
                background: r.thumb ? `center / cover url("${r.thumb}")` : "var(--x-grey-bezel)",
              }}
            />
            <button
              type="button"
              aria-current={r.selected ? "true" : undefined}
              onClick={() => props.onSelect(r.key)}
              onKeyDown={(e) => onKey(e, i)}
              style={{ flex: 1, display: "flex", alignItems: "center", gap: 10, minHeight: 56, background: "transparent", border: 0, padding: 0, textAlign: "left", fontWeight: 600 }}
            >
              <span>{r.title}</span>
              <span style={{ marginLeft: "auto", fontSize: 12, fontWeight: 400, color: r.notListed === true ? "var(--color-danger)" : "var(--color-text-2)", whiteSpace: "nowrap" }}>{r.kind}</span>
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={props.onAdd}
        style={{ background: "transparent", border: 0, color: "var(--color-brand-strong)", fontWeight: 600, fontSize: 14, padding: "var(--space-2) 2px", minHeight: 40 }}
      >
        {props.addLabel}
      </button>
    </div>
  );
}
