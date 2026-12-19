// 가운데 키커 · h2 · 설명 · 카드(STEP 번호 · 영문 배지 · 아이콘 · 제목 · 본문 · 키워드 칩) 꼴 — 글은 쪽이 넘깁니다(홈페이지 리뉴얼 R1).
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

export type ApproachCard = {
  /** 카드 위 작은 줄(예: Step 01 · Read). */
  label?: string;
  /** 큰 번호(예: 01). */
  number?: string;
  icon?: LucideIcon;
  title: string;
  body: string;
  chips?: string[];
};

/** 카드 아래 흰 상자(첫 줄 굵게 · 나머지 본문). */
export function WhiteBox({ lines }: { lines: string[] }) {
  return (
    <div className="mt-8 rounded-2xl border border-[var(--border-hairline)] bg-white p-6 md:mt-10 md:p-8">
      {lines.map((l, i) =>
        i === 0 ? (
          <p key={l} className="mb-3 text-[17px] font-semibold leading-[1.5] text-[var(--text-ink)] md:text-[19px]" style={{ wordBreak: "keep-all" }}>
            {l}
          </p>
        ) : (
          <p key={l} className={`${i === lines.length - 1 ? "mb-0" : "mb-3"} text-[15px] leading-relaxed text-[var(--text-charcoal)]`} style={{ wordBreak: "keep-all" }}>
            {l}
          </p>
        )
      )}
    </div>
  );
}

export default function PLSApproachSection({
  id,
  kicker,
  title,
  body,
  cards,
  below,
  bg = "soft",
}: {
  id?: string;
  kicker: string;
  title: [string, string];
  body?: string;
  cards: ApproachCard[];
  below?: ReactNode;
  bg?: "soft" | "canvas";
}) {
  const cols = cards.length === 3 ? "lg:grid-cols-3" : "md:grid-cols-2";
  return (
    <section
      id={id}
      className="py-16 md:py-24 lg:py-[100px]"
      style={{ backgroundColor: bg === "soft" ? "var(--bg-surface-soft)" : "var(--bg-canvas)" }}
    >
      <div className="container mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
        <div className="mx-auto mb-12 max-w-3xl text-center md:mb-14">
          <span className="section-kicker mb-5">{kicker}</span>
          <h2 className="mb-5 text-[26px] font-semibold leading-[1.3] tracking-[-0.02em] text-[var(--text-ink)] md:text-[40px]" style={{ wordBreak: "keep-all" }}>
            {title[0]}
            <br />
            <span className="highlight highlight-light">{title[1]}</span>
          </h2>
          {body && (
            <p className="mb-0 text-base leading-relaxed text-[var(--text-slate)] md:text-lg" style={{ wordBreak: "keep-all" }}>
              {body}
            </p>
          )}
        </div>

        <div className={`grid gap-5 md:gap-6 ${cols}`}>
          {cards.map((c) => {
            const Icon = c.icon;
            return (
              <article
                key={c.title}
                className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-white p-6 ring-1 ring-[var(--border-hairline)] shadow-[0_8px_22px_rgba(18,44,81,0.06)] md:p-8"
              >
                <span
                  aria-hidden
                  className="absolute left-0 right-0 top-0 h-[3px]"
                  style={{ background: "linear-gradient(90deg, var(--accent-gold) 0%, #E1C99A 60%, transparent 100%)" }}
                />
                {(c.label || c.number || Icon) && (
                  <div className="mb-4 flex items-start justify-between gap-4">
                    <div>
                      {c.label && (
                        <p className="mb-2 flex items-center text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text-steel)]">
                          <span aria-hidden className="mr-2.5 inline-block h-px w-6" style={{ background: "var(--accent-gold)" }} />
                          {c.label}
                        </p>
                      )}
                      {c.number && (
                        <p className="mb-0 font-semibold leading-none tracking-tight text-[var(--accent-gold)]" style={{ fontSize: "40px" }}>
                          {c.number}
                        </p>
                      )}
                    </div>
                    {Icon && (
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--bg-surface-soft)] ring-1 ring-[var(--border-hairline)] text-[var(--primary-navy)]">
                        <Icon className="h-5 w-5" strokeWidth={1.8} />
                      </span>
                    )}
                  </div>
                )}
                <h3 className="mb-4 text-[20px] font-semibold leading-[1.4] text-[var(--text-ink)] md:text-[23px]" style={{ wordBreak: "keep-all" }}>
                  {c.title}
                </h3>
                <div className="mb-4 h-px w-full bg-[var(--border-hairline)]" />
                <p className="mb-5 text-[15px] leading-[1.75] text-[var(--text-charcoal)]" style={{ wordBreak: "keep-all" }}>
                  {c.body}
                </p>
                {c.chips && c.chips.length > 0 && (
                  <div className="mt-auto flex flex-wrap gap-1.5">
                    {c.chips.map((k) => (
                      <span key={k} className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface-soft)] px-3 py-1 text-[12px] font-medium text-[var(--text-charcoal)]">
                        {k}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {below}
      </div>
    </section>
  );
}
