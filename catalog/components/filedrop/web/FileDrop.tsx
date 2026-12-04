import { useId, useRef, useState } from "react";
import type { ReactNode } from "react";

export type FFileDropState = "default" | "refused" | "uploading";

/**
 * Choose or drop one file. The caller checks the file before anything is sent. A refusal lists each value against its
 * limit and keeps the old file; an upload shows progress and a Cancel while the old file stays.
 */
export function FFileDrop(props: {
  state: FFileDropState;
  thumb?: string | null;
  thumbWidth?: number;
  name: string;
  detail?: ReactNode;
  refusals?: string[];
  progress?: number; // 0 to 100
  progressLabel?: string;
  chooseLabel: string;
  cancelLabel: string;
  dropHint: string;
  accept: string;
  onFile: (file: File) => void;
  onCancel?: () => void;
}) {
  const inputId = useId();
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const refused = props.state === "refused";
  const width = props.thumbWidth ?? 96;
  return (
    <div style={{ display: "flex", gap: "var(--space-4)", alignItems: "center" }}>
      <div
        aria-hidden="true"
        style={{
          width,
          height: Math.round(width * 1.5),
          flex: "none",
          borderRadius: "var(--radius-field)",
          background: props.thumb ? `center / cover url("${props.thumb}")` : "var(--x-grey-bezel)",
          opacity: props.state === "uploading" ? 0.5 : 1,
        }}
      />
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          const file = e.dataTransfer.files[0];
          if (file !== undefined && props.state !== "uploading") props.onFile(file);
        }}
        style={{
          flex: 1,
          border: `1px ${refused ? "solid" : "dashed"} ${refused ? "var(--color-danger)" : over ? "var(--color-brand-strong)" : "var(--color-line)"}`,
          borderRadius: "var(--radius-field)",
          padding: "var(--space-4)",
          color: "var(--color-text-2)",
          fontSize: "var(--type-caption-size)",
          lineHeight: "var(--type-caption-line)",
        }}
      >
        <b style={{ color: "var(--color-text-1)" }}>{props.name}</b>
        {props.detail !== undefined ? <div>{props.detail}</div> : null}
        {refused && props.refusals !== undefined ? (
          <ul role="alert" style={{ margin: "var(--space-2) 0", padding: 0, listStyle: "none", color: "var(--color-danger)" }}>
            {props.refusals.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        ) : null}
        {props.state === "uploading" ? (
          <div>
            <div style={{ marginTop: "var(--space-2)" }}>{props.progressLabel}</div>
            <div
              role="progressbar"
              aria-label={props.progressLabel}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(props.progress ?? 0)}
              style={{ height: 6, borderRadius: 3, background: "var(--color-line)", marginTop: "var(--space-2)", overflow: "hidden" }}
            >
              <div style={{ height: "100%", width: `${Math.min(100, Math.max(0, props.progress ?? 0))}%`, background: "var(--color-brand)" }} />
            </div>
          </div>
        ) : null}
        <div style={{ marginTop: "var(--space-2)", display: "flex", alignItems: "center", gap: "var(--space-2)", flexWrap: "wrap" }}>
          {props.state === "uploading" ? (
            <button type="button" onClick={props.onCancel} style={smallButton}>
              {props.cancelLabel}
            </button>
          ) : (
            <>
              <input
                ref={input}
                id={inputId}
                type="file"
                accept={props.accept}
                className="visually-hidden"
                tabIndex={-1}
                aria-hidden="true"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file !== undefined) props.onFile(file);
                  e.target.value = "";
                }}
              />
              <button type="button" onClick={() => input.current?.click()} style={smallButton}>
                {props.chooseLabel}
              </button>
              <span>{props.dropHint}</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

const smallButton = {
  height: 32,
  padding: "0 18px",
  borderRadius: "var(--radius-pill)",
  border: "1px solid var(--color-line)",
  background: "transparent",
  color: "var(--color-text-1)",
  fontWeight: 600,
  fontSize: "var(--x-body-size)",
} as const;
