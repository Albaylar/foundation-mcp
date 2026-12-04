import type { ReactNode } from "react";

export type FPreviewLang = "en" | "tr";

/**
 * An approximate iPhone-size view of one funnel step: the picture, the draft's own words over it, the one action.
 * An overflowing text is outlined and named, never cut off silently (`headingFlag`, `bodyFlag`). `note` says it is approximate.
 */
export function FPhonePreview(props: {
  label: string;
  lang: FPreviewLang;
  langLabels: Record<FPreviewLang, string>;
  onLang: (lang: FPreviewLang) => void;
  stepText: string;
  picture: string | null;
  accent?: string | null;
  heading: string;
  body: string;
  action: string;
  headingFlag?: string;
  bodyFlag?: string;
  note: ReactNode;
  steps?: { prevLabel: string; nextLabel: string; canPrev: boolean; canNext: boolean; onPrev: () => void; onNext: () => void };
}) {
  const tab = (l: FPreviewLang) => (
    <button
      key={l}
      type="button"
      aria-pressed={props.lang === l}
      onClick={() => props.onLang(l)}
      style={{
        fontSize: "var(--type-caption-size)",
        fontWeight: 600,
        padding: "4px 10px",
        borderRadius: "var(--radius-pill)",
        border: "1px solid var(--color-line)",
        background: props.lang === l ? "var(--color-text-1)" : "transparent",
        color: props.lang === l ? "var(--color-surface)" : "var(--color-text-2)",
      }}
    >
      {props.langLabels[l]}
    </button>
  );
  return (
    <aside aria-label={props.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--space-3)" }}>
      <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
        {tab("en")}
        {tab("tr")}
        <span style={{ fontSize: "var(--type-caption-size)", color: "var(--color-text-2)", marginLeft: 6 }}>{props.stepText}</span>
      </div>
      <div
        style={{
          width: 300,
          height: 650,
          borderRadius: 44,
          border: "8px solid var(--x-grey-bezel)",
          overflow: "hidden",
          position: "relative",
          background: props.picture ? `center / cover url("${props.picture}")` : "var(--color-media-ground)",
          boxShadow: "var(--x-shadow-dialog)",
        }}
      >
        <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, top: "50%", bottom: 0, background: "linear-gradient(transparent, var(--color-media-ground) 22%)" }} />
        <div style={{ position: "absolute", left: 18, right: 18, bottom: 86, color: "var(--color-on-media)" }}>
          {props.headingFlag !== undefined ? <FlagTag text={props.headingFlag} /> : null}
          <div
            style={{
              font: "34px/42px var(--x-font-display)",
              textTransform: "uppercase",
              margin: "0 0 var(--space-2)",
              outline: props.headingFlag !== undefined ? "2px dashed var(--color-danger)" : "none",
              outlineOffset: 4,
              overflowWrap: "anywhere",
            }}
          >
            {props.heading}
          </div>
          {props.bodyFlag !== undefined ? <FlagTag text={props.bodyFlag} /> : null}
          <div style={{ fontSize: 14, lineHeight: "19px", outline: props.bodyFlag !== undefined ? "2px dashed var(--color-danger)" : "none", outlineOffset: 4, overflowWrap: "anywhere" }}>{props.body}</div>
        </div>
        <div
          style={{
            position: "absolute",
            left: 16,
            right: 16,
            bottom: 24,
            height: 46,
            borderRadius: "var(--radius-pill)",
            background: props.accent ?? "var(--color-brand)",
            color: "var(--color-on-brand)",
            fontWeight: 700,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {props.action}
        </div>
      </div>
      {props.steps !== undefined ? (
        <div style={{ display: "flex", gap: "var(--space-2)" }}>
          <StepButton label={props.steps.prevLabel} disabled={!props.steps.canPrev} onClick={props.steps.onPrev} />
          <StepButton label={props.steps.nextLabel} disabled={!props.steps.canNext} onClick={props.steps.onNext} />
        </div>
      ) : null}
      <p style={{ margin: 0, fontSize: 12, color: "var(--color-text-2)", textAlign: "center", maxWidth: 300, lineHeight: "17px" }}>{props.note}</p>
    </aside>
  );
}

function FlagTag(props: { text: string }) {
  return (
    <span
      style={{
        display: "inline-block",
        background: "var(--color-danger)",
        color: "var(--color-on-danger)",
        fontSize: 11,
        fontWeight: 700,
        padding: "2px 8px",
        borderRadius: 6,
        marginBottom: 10,
      }}
    >
      {props.text}
    </span>
  );
}

function StepButton(props: { label: string; disabled: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      disabled={props.disabled}
      onClick={props.onClick}
      style={{
        height: 32,
        padding: "0 14px",
        borderRadius: "var(--radius-pill)",
        border: "1px solid var(--color-line)",
        background: "transparent",
        color: "var(--color-text-1)",
        fontWeight: 600,
        opacity: props.disabled ? 0.45 : 1,
      }}
    >
      {props.label}
    </button>
  );
}
