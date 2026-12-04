import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";

export type FItemRow = {
  id: string;
  thumb?: string | null;
  title: string;
  href?: string; // the title opens this address
  kind: string;
  position: string; // "3", or "3 → 2" while the order is being changed
  starts: string;
  ends: string;
  state: ReactNode;
  lastChange: string;
  action?: ReactNode;
};

export type FItemTableReorder = {
  movingId: string | null; // the row that is picked up
  onPick: (id: string) => void;
  onMove: (id: string, delta: -1 | 1) => void; // one place up or down
  onDrop: (from: string, onto: string) => void; // dragged with the pointer
  hint: string; // "Row 3 of 6. Up or down arrow to move it" (read to a screen reader)
};

const cell = { padding: "10px var(--space-3)", fontSize: 14, whiteSpace: "nowrap" } as const;

/**
 * The trends list. `loading` draws skeleton rows. With `reorder` the rows take focus and move with the arrow keys
 * (or are dragged); the row being moved is marked by more than color.
 */
export function FItemTable(props: {
  label: string;
  columns: string[]; // seven names, the last column (actions) has none
  rows: FItemRow[];
  loading?: boolean;
  skeletonRows?: number;
  reorder?: FItemTableReorder;
}) {
  const refs = useRef(new Map<string, HTMLTableRowElement>());
  const [dragging, setDragging] = useState<string | null>(null);
  const moving = props.reorder?.movingId ?? null;
  const order = props.rows.map((r) => r.id).join(",");
  useEffect(() => {
    if (moving !== null) refs.current.get(moving)?.focus();
  }, [order, moving]);
  const onKey = (e: KeyboardEvent<HTMLTableRowElement>, id: string) => {
    if (props.reorder === undefined) return;
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      props.reorder.onMove(id, e.key === "ArrowUp" ? -1 : 1);
    }
  };
  const head = (
    <tr>
      {props.columns.map((c, i) => (
        <th key={i} scope="col" style={{ textAlign: "left", color: "var(--color-text-2)", fontSize: 12, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", padding: "0 var(--space-3)" }}>
          {c}
        </th>
      ))}
    </tr>
  );
  const rowStyle = (id: string) => {
    const on = moving === id;
    return {
      background: on ? "var(--x-grey-moving)" : "var(--color-surface-2)",
      outline: on ? "2px solid var(--color-brand-strong)" : "none",
    } as const;
  };
  return (
    <table aria-label={props.label} aria-busy={props.loading === true ? true : undefined} style={{ width: "100%", borderCollapse: "separate", borderSpacing: "0 6px" }}>
      <thead>{head}</thead>
      <tbody>
        {props.loading === true
          ? Array.from({ length: props.skeletonRows ?? 5 }, (_, i) => (
              <tr key={i} aria-hidden="true" style={{ background: "var(--color-surface-2)" }}>
                {props.columns.map((_c, j) => (
                  <td key={j} style={cell}>
                    <span style={{ display: "inline-block", height: 14, width: j === 0 ? 160 : 60, borderRadius: 7, background: "linear-gradient(90deg, var(--x-grey-skeleton-a), var(--x-grey-skeleton-b), var(--x-grey-skeleton-a))" }} />
                  </td>
                ))}
              </tr>
            ))
          : props.rows.map((r) => (
              <tr
                key={r.id}
                ref={(el) => {
                  if (el === null) refs.current.delete(r.id);
                  else refs.current.set(r.id, el);
                }}
                tabIndex={props.reorder !== undefined ? 0 : undefined}
                aria-label={props.reorder !== undefined ? `${r.title}. ${props.reorder.hint}` : undefined}
                aria-selected={props.reorder !== undefined ? moving === r.id : undefined}
                draggable={props.reorder !== undefined}
                onFocus={() => {
                  if (props.reorder !== undefined && moving !== r.id) props.reorder.onPick(r.id);
                }}
                onKeyDown={(e) => onKey(e, r.id)}
                onDragStart={() => setDragging(r.id)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  if (dragging !== null && dragging !== r.id) props.reorder?.onDrop(dragging, r.id);
                  setDragging(null);
                }}
                style={rowStyle(r.id)}
              >
                <td style={cell}>
                  <span style={{ display: "flex", alignItems: "center", gap: "var(--space-3)", fontWeight: 600 }}>
                    <span
                      aria-hidden="true"
                      style={{ width: 34, height: 50, borderRadius: "var(--x-radius-thumb)", flex: "none", background: r.thumb ? `center / cover url("${r.thumb}")` : "var(--x-grey-bezel)" }}
                    />
                    {r.href !== undefined ? <a href={r.href} style={{ color: "inherit", textDecoration: "none" }}>{r.title}</a> : r.title}
                  </span>
                </td>
                <td style={{ ...cell, color: "var(--color-text-2)" }}>{r.kind}</td>
                <td style={cell}>{r.position}</td>
                <td style={{ ...cell, color: "var(--color-text-2)" }}>{r.starts}</td>
                <td style={{ ...cell, color: "var(--color-text-2)" }}>{r.ends}</td>
                <td style={cell}>{r.state}</td>
                <td style={{ ...cell, color: "var(--color-text-2)" }}>{r.lastChange}</td>
                <td style={{ ...cell, textAlign: "right" }}>{r.action}</td>
              </tr>
            ))}
      </tbody>
    </table>
  );
}
