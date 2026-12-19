// 남색 섹션 꼴(가운데 키커 · h2 둘째 줄 금색 · 개념 카드 줄 · 흐름 칸 · 칩 줄 · 금색 테두리 인용 상자) — 글은 쪽이 넘깁니다(홈페이지 리뉴얼 R1).
// tone="light" = 같은 칩 줄 꼴을 밝은 바탕 섹션 안에(미취학 P6).
import type { LucideIcon } from "lucide-react";

export type Concept = { icon: LucideIcon; axis?: string; label: string; caption: string; desc: string };
export type Chip = { mark?: string; tag?: string; label: string; desc?: string; on?: boolean };

function RowLabel({ text, dark }: { text: string; dark: boolean }) {
  return (
    <div className="mb-6 flex items-center gap-3 md:mb-7">
      <span aria-hidden className="inline-block h-px w-8" style={{ background: "rgba(212, 180, 131, 0.55)" }} />
      <p className={`mb-0 text-[11px] font-semibold tracking-[0.18em] uppercase md:text-[12px] ${dark ? "text-[var(--accent-gold)]" : "text-[var(--text-steel)]"}`}>
        {text}
      </p>
    </div>
  );
}

export default function CoreProblemDarkSection({
  id,
  kicker,
  title,
  body,
  cardsLabel,
  concepts,
  flow,
  chipsLabel,
  chips,
  quote,
  after,
  tone = "dark",
}: {
  id?: string;
  kicker: string;
  title: [string, string];
  body?: string[];
  cardsLabel?: string;
  concepts?: Concept[];
  flow?: { label: string; caption: string }[];
  chipsLabel?: string;
  chips?: Chip[];
  quote?: { head: string; body: string[] };
  after?: string;
  tone?: "dark" | "light";
}) {
  const dark = tone === "dark";
  const conceptCols = concepts && concepts.length === 2 ? "sm:grid-cols-2" : concepts && concepts.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-4";
  const flowCols = flow && flow.length === 2 ? "grid-cols-2" : "grid-cols-2 lg:grid-cols-4";
  const chipCols = chips && chips.length === 3 ? "sm:grid-cols-3" : "grid-cols-2 lg:grid-cols-4";

  return (
    <section
      id={id}
      className="py-16 md:py-24 lg:py-[100px]"
      style={dark ? { backgroundColor: "var(--primary-navy)", color: "#FFFFFF" } : { backgroundColor: "var(--bg-surface-soft)" }}
    >
      <div className="container mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
        <div className="mb-5 text-center">
          <span className={`section-kicker inline-flex ${dark ? "section-kicker--dark" : ""}`}>{kicker}</span>
        </div>
        <h2
          className={`mb-6 mx-auto max-w-5xl text-center font-semibold leading-[1.4] ${dark ? "text-white" : "text-[var(--text-ink)]"}`}
          style={{ fontSize: "clamp(24px, 4.2vw, 30px)", wordBreak: "keep-all" }}
        >
          {title[0]}
          <br />
          {dark ? (
            <span style={{ color: "var(--accent-gold)", fontSize: "clamp(26px, 4.6vw, 34px)" }}>{title[1]}</span>
          ) : (
            <span className="highlight highlight-light" style={{ fontSize: "clamp(26px, 4.6vw, 34px)" }}>
              {title[1]}
            </span>
          )}
        </h2>
        {body && body.length > 0 && (
          <div className="mb-12 mx-auto max-w-3xl space-y-2 text-center md:mb-14">
            {body.map((l) => (
              <p
                key={l}
                className={`mb-0 ${dark ? "text-white/85" : "text-[var(--text-slate)]"}`}
                style={{ fontSize: "clamp(15px, 2.8vw, 17px)", lineHeight: 1.75, wordBreak: "keep-all" }}
              >
                {l}
              </p>
            ))}
          </div>
        )}

        {concepts && concepts.length > 0 && (
          <div className="mb-10 rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm md:p-10">
            {cardsLabel && <RowLabel text={cardsLabel} dark />}
            <div className={`grid grid-cols-1 gap-3 md:gap-4 ${conceptCols}`}>
              {concepts.map((c) => {
                const Icon = c.icon;
                return (
                  <div key={c.label + c.caption} className="relative h-full rounded-2xl bg-[var(--primary-navy-dark)] p-5 ring-1 ring-white/10">
                    <div className="mb-3 flex items-center justify-between">
                      <span
                        className="flex h-9 w-9 items-center justify-center rounded-full ring-1"
                        style={{ background: "rgba(212, 180, 131, 0.14)", borderColor: "rgba(212, 180, 131, 0.28)", color: "var(--accent-gold)" }}
                      >
                        <Icon className="h-[17px] w-[17px]" strokeWidth={1.7} />
                      </span>
                      {c.axis && <span className="text-[10.5px] font-semibold tracking-[0.18em] text-[var(--accent-gold)]/80 uppercase">{c.axis}</span>}
                    </div>
                    <p className="mb-0.5 text-[16px] font-semibold text-white md:text-[17px]" style={{ wordBreak: "keep-all" }}>
                      {c.label}
                    </p>
                    <p className="mb-3 text-[10.5px] tracking-[0.06em] text-white/50 md:text-[11px]">{c.caption}</p>
                    <p className="mb-0 text-[13.5px] leading-[1.6] text-white/75" style={{ wordBreak: "keep-all" }}>
                      {c.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {flow && flow.length > 0 && (
          <div className={`mb-10 grid gap-3 md:gap-4 ${flowCols}`}>
            {flow.map((f, i) => (
              <div key={f.label} className="relative h-full rounded-2xl bg-[var(--primary-navy-dark)] p-4 ring-1 ring-white/10 md:p-5">
                <span className="mb-3 block text-[10.5px] font-semibold tracking-[0.18em] text-white/40 uppercase tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mb-0.5 text-[15px] font-semibold text-white md:text-[16px]">{f.label}</p>
                <p className="mb-0 text-[10.5px] tracking-[0.06em] text-white/50 md:text-[11px]">{f.caption}</p>
              </div>
            ))}
          </div>
        )}

        {chips && chips.length > 0 && (
          <div className={dark ? "" : "mx-auto max-w-5xl"}>
            {chipsLabel && (
              <div className="mb-4 flex items-center justify-center gap-3">
                <span aria-hidden className="inline-block h-px w-8" style={{ background: "rgba(212, 180, 131, 0.55)" }} />
                <p className={`mb-0 text-[11px] font-semibold tracking-[0.18em] uppercase md:text-[12px] ${dark ? "text-[var(--accent-gold)]" : "text-[var(--text-steel)]"}`}>
                  {chipsLabel}
                </p>
                <span aria-hidden className="inline-block h-px w-8" style={{ background: "rgba(212, 180, 131, 0.55)" }} />
              </div>
            )}
            <div className={`grid gap-3 ${chipCols}`}>
              {chips.map((c) => (
                <div
                  key={c.label}
                  className={`rounded-xl p-4 ring-1 ${
                    dark
                      ? "bg-white/[0.04] ring-white/10"
                      : c.on
                        ? "bg-white ring-[var(--accent-gold)] shadow-[0_8px_22px_rgba(18,44,81,0.08)]"
                        : "bg-white ring-[var(--border-hairline)]"
                  }`}
                >
                  {c.mark && (
                    <p className={`mb-2 text-[11px] font-semibold tracking-[0.16em] uppercase ${c.on ? "text-[var(--accent-gold)]" : "text-[var(--text-steel)]"}`}>
                      {c.mark}
                    </p>
                  )}
                  {c.tag && (
                    <div className="mb-1.5 flex items-center gap-2">
                      <span aria-hidden className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--accent-gold)" }} />
                      <span className={`text-[10.5px] font-semibold tracking-[0.16em] uppercase ${dark ? "text-white/55" : "text-[var(--text-steel)]"}`}>{c.tag}</span>
                    </div>
                  )}
                  <p className={`mb-0 text-[14.5px] font-medium md:text-[15px] ${dark ? "text-white" : "text-[var(--text-ink)]"}`} style={{ wordBreak: "keep-all" }}>
                    {c.label}
                  </p>
                  {c.desc && (
                    <p className={`mt-1 mb-0 text-[13px] leading-[1.55] ${dark ? "text-white/70" : "text-[var(--text-slate)]"}`} style={{ wordBreak: "keep-all" }}>
                      {c.desc}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {quote && (
          <div className="mt-12 mx-auto max-w-4xl md:mt-14">
            <div className="overflow-hidden rounded-2xl px-6 py-7 md:px-9 md:py-9" style={{ borderLeft: "3px solid var(--accent-gold)", background: "rgba(255, 255, 255, 0.04)" }}>
              <p className="mb-3 text-center text-[11.5px] font-semibold tracking-[0.18em] uppercase md:text-[12px]" style={{ color: "var(--accent-gold)" }}>
                <span aria-hidden className="mr-2.5 inline-block h-px w-7 align-middle" style={{ background: "var(--accent-gold)" }} />
                {quote.head}
              </p>
              {quote.body.map((l) => (
                <p key={l} className="mb-1 text-center font-medium leading-[1.55] text-white" style={{ fontSize: "clamp(17px, 3vw, 21px)", wordBreak: "keep-all" }}>
                  {l}
                </p>
              ))}
            </div>
          </div>
        )}

        {after && (
          <p className={`mt-8 mb-0 text-center text-[15px] ${dark ? "text-white/80" : "text-[var(--text-slate)]"}`} style={{ wordBreak: "keep-all" }}>
            {after}
          </p>
        )}
      </div>
    </section>
  );
}
