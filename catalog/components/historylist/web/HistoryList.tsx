import type { ReactNode } from "react";

export type FHistoryRow = {
  key: string;
  version: string;
  action: string;
  by: string;
  when: string;
  review: string;
  trailing?: ReactNode; // the live pill, or "Roll back to vN"
};

const cell = { padding: "12px 14px", fontSize: 14, textAlign: "left" } as const;

/** Every publish, rollback and takedown, newest first, read-only. */
export function FHistoryList(props: { label: string; columns: string[]; rows: FHistoryRow[] }) {
  return (
    <table aria-label={props.label} style={{ width: "100%", borderCollapse: "separate", borderSpacing: "0 8px" }}>
      <thead>
        <tr>
          {props.columns.map((c, i) => (
            <th key={i} scope="col" style={{ ...cell, padding: "0 14px", color: "var(--color-text-2)", fontSize: 12, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase" }}>
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {props.rows.map((r) => (
          <tr key={r.key} style={{ background: "var(--color-surface-2)" }}>
            <th scope="row" style={{ ...cell, borderRadius: "var(--radius-card) 0 0 var(--radius-card)" }}>
              {r.version}
            </th>
            <td style={cell}>{r.action}</td>
            <td style={{ ...cell, color: "var(--color-text-2)" }}>{r.by}</td>
            <td style={{ ...cell, color: "var(--color-text-2)" }}>{r.when}</td>
            <td style={cell}>{r.review}</td>
            <td style={{ ...cell, borderRadius: "0 var(--radius-card) var(--radius-card) 0" }}>{r.trailing}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
