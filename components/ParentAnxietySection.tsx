// 왼쪽 키커 · 작은 머리 줄 · h2 · 카드 · 남색 테두리 상자 / 오른쪽 사진 또는 글 상자 꼴 — 글은 쪽이 넘깁니다(홈페이지 리뉴얼 R1).
import type { ReactNode } from "react";

export type NumberCard = { num?: string; title: string; body?: string };

/** 남색 테두리 글 상자(옛 «Parent's Question» 상자 꼴). strong = 굵게 둘 줄. */
export function NavyBox({
  head,
  lines,
  strong = "last",
  className = "",
}: {
  head?: string;
  lines: string[];
  strong?: "first" | "last" | "none";
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border-l-[3px] bg-[var(--bg-surface-soft)] px-6 py-6 md:px-7 md:py-7 ${className}`}
      style={{ borderColor: "var(--primary-navy)" }}
    >
      {head && (
        <p className="mb-4 flex items-center text-[13px] font-semibold uppercase tracking-[0.18em] text-[var(--text-steel)]">
          <span aria-hidden className="mr-3 inline-block h-px w-8" style={{ background: "var(--accent-gold)" }} />
          {head}
        </p>
      )}
      {lines.map((l, i) => {
        const isStrong = (strong === "first" && i === 0) || (strong === "last" && i === lines.length - 1 && lines.length > 1);
        return (
          <p
            key={l}
            className={`${i === lines.length - 1 ? "mb-0" : "mb-3"} ${
              isStrong
                ? "text-[15.5px] font-semibold leading-[1.65] text-[var(--primary-navy)] md:text-[16.5px]"
                : "text-[15px] leading-[1.75] text-[var(--text-charcoal)] md:text-[16px]"
            }`}
            style={{ wordBreak: "keep-all" }}
          >
            {l}
          </p>
        );
      })}
    </div>
  );
}

export default function ParentAnxietySection({
  id,
  kicker,
  lead,
  title,
  body,
  cardsLabel,
  cards,
  box,
  closing,
  aside,
  after,
  bg = "canvas",
}: {
  id?: string;
  kicker?: string;
  lead?: string;
  title: [string, string];
  /** 제목 아래 본문 줄(카드 앞). */
  body?: string[];
  cardsLabel?: string;
  cards?: NumberCard[];
  box?: ReactNode;
  closing?: string;
  /** 오른쪽 칸: 사진 주소 또는 글 상자. 없으면 왼쪽 칸이 폭 전체. */
  aside?: { image: string } | { node: ReactNode };
  after?: ReactNode;
  bg?: "canvas" | "soft";
}) {
  const cols = cards && cards.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3";
  return (
    <section
      id={id}
      className="py-16 md:py-24 lg:py-[100px]"
      style={{ backgroundColor: bg === "soft" ? "var(--bg-surface-soft)" : "var(--bg-canvas)" }}
    >
      <div className="container mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
        <div className={`grid items-start gap-12 lg:gap-16 ${aside ? "lg:grid-cols-5" : ""}`}>
          <div className={aside ? "lg:col-span-3" : ""}>
            {kicker && <span className="section-kicker mb-4">{kicker}</span>}
            {lead && <p className="mb-2 text-base text-[var(--text-slate)]">{lead}</p>}
            <h2
              className="mb-8 text-3xl font-semibold leading-[1.2] tracking-[-0.02em] text-[var(--text-ink)] md:mb-10 md:text-5xl"
              style={{ wordBreak: "keep-all" }}
            >
              {title[0]}
              <br />
              <span className="highlight highlight-light">{title[1]}</span>
            </h2>

            {body && body.length > 0 && (
              <div className="mb-8 space-y-2 md:mb-10">
                {body.map((l) => (
                  <p key={l} className="mb-0 text-base leading-relaxed text-[var(--text-slate)] md:text-lg" style={{ wordBreak: "keep-all" }}>
                    {l}
                  </p>
                ))}
              </div>
            )}

            {cardsLabel && (
              <p className="mb-6 flex items-center text-[13px] font-semibold uppercase tracking-[0.18em] text-[var(--text-steel)] md:mb-7">
                <span aria-hidden className="mr-3 inline-block h-px w-8" style={{ background: "var(--accent-gold)" }} />
                {cardsLabel}
              </p>
            )}
            {cards && cards.length > 0 && (
              <div className={`grid gap-4 md:gap-5 ${cols}`}>
                {cards.map((c) => (
                  <article
                    key={c.title}
                    className="relative flex h-full flex-col overflow-hidden rounded-2xl bg-white p-6 ring-1 ring-[var(--border-hairline)] shadow-[0_8px_22px_rgba(18,44,81,0.06)] md:p-7"
                  >
                    <span
                      aria-hidden
                      className="absolute left-0 right-0 top-0 h-[3px]"
                      style={{ background: "linear-gradient(90deg, var(--accent-gold) 0%, #E1C99A 60%, transparent 100%)" }}
                    />
                    {c.num && (
                      <span className="mb-4 font-semibold leading-none tracking-tight text-[var(--accent-gold)]" style={{ fontSize: "28px" }}>
                        {c.num}
                      </span>
                    )}
                    <p className="mb-2 text-[17px] font-semibold leading-[1.45] text-[var(--text-ink)] md:text-[18px]" style={{ wordBreak: "keep-all" }}>
                      {c.title}
                    </p>
                    {c.body && (
                      <p className="mb-0 text-[14px] leading-[1.65] text-[var(--text-slate)]" style={{ wordBreak: "keep-all" }}>
                        {c.body}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            )}

            {box && <div className={cards && cards.length > 0 ? "mt-10 md:mt-12" : ""}>{box}</div>}

            {closing && (
              <p className="mt-8 mb-0 text-[16px] font-semibold leading-[1.6] text-[var(--primary-navy)] md:text-[17px]" style={{ wordBreak: "keep-all" }}>
                {closing}
              </p>
            )}
            {after}
          </div>

          {aside && (
            <div className="lg:col-span-2">
              {"image" in aside ? (
                <div className="overflow-hidden rounded-3xl shadow-[0_10px_30px_rgba(18,44,81,0.08)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={aside.image} alt="" className="block w-full h-auto" />
                </div>
              ) : (
                aside.node
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
