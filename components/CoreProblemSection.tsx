// 왼쪽 / 오른쪽 두 칸 대비 꼴(키커 · h2 · 본문 · 두 칸 · 맺음 줄) — 글은 쪽이 넘깁니다(홈페이지 리뉴얼 R1).
import { Check, Search } from "lucide-react";

export default function CoreProblemSection({
  kicker,
  title,
  body,
  columns,
  closing,
}: {
  kicker: string;
  title: [string, string];
  body: string;
  columns: [{ name: string; items: string[] }, { name: string; items: string[] }];
  closing: string;
}) {
  const [left, right] = columns;
  return (
    <section className="py-16 md:py-24 lg:py-[100px]" style={{ backgroundColor: "var(--bg-canvas)" }}>
      <div className="container mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
        <div className="max-w-4xl">
          <div className="mb-10 md:mb-12">
            <span className="section-kicker mb-5">{kicker}</span>
            <h2 className="text-[28px] font-semibold text-[var(--text-ink)] md:text-[42px]" style={{ lineHeight: 1.3, wordBreak: "keep-all" }}>
              {title[0]}
              <br />
              <span className="highlight highlight-light">{title[1]}</span>
            </h2>
          </div>

          <p className="mb-12 text-[var(--text-charcoal)] md:mb-14" style={{ fontSize: "17px", lineHeight: 1.75, wordBreak: "keep-all" }}>
            {body}
          </p>

          <div className="mb-12 grid gap-4 md:mb-14 md:grid-cols-2 md:gap-5">
            <div className="relative overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-white p-7">
              <h3 className="mb-5 text-[19px] font-semibold leading-[1.4] text-[var(--text-ink)] md:text-[20px]">{left.name}</h3>
              <ul className="space-y-3">
                {left.items.map((m) => (
                  <li key={m} className="flex items-center gap-3 text-[14.5px] text-[var(--text-charcoal)] md:text-[15px]">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--bg-surface-soft)] ring-1 ring-[var(--border-hairline)]">
                      <Check className="h-3.5 w-3.5 text-[var(--text-steel)]" strokeWidth={2.4} />
                    </span>
                    <span style={{ wordBreak: "keep-all" }}>{m}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="relative overflow-hidden rounded-2xl border bg-white p-7"
              style={{
                borderColor: "rgba(212, 180, 131, 0.45)",
                background: "linear-gradient(180deg, rgba(242, 239, 233, 0.55) 0%, rgba(255, 255, 255, 1) 70%)",
              }}
            >
              <span
                aria-hidden
                className="absolute left-0 right-0 top-0 h-[3px]"
                style={{ background: "linear-gradient(90deg, var(--accent-gold) 0%, #E1C99A 60%, transparent 100%)" }}
              />
              <h3 className="mb-5 text-[19px] font-semibold leading-[1.4] text-[var(--text-ink)] md:text-[20px]">{right.name}</h3>
              <ul className="space-y-3">
                {right.items.map((m) => (
                  <li key={m} className="flex items-center gap-3 text-[14.5px] font-medium text-[var(--text-charcoal)] md:text-[15px]">
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full ring-1"
                      style={{ background: "rgba(212, 180, 131, 0.14)", borderColor: "rgba(212, 180, 131, 0.45)", color: "var(--primary-navy)" }}
                    >
                      <Search className="h-[15px] w-[15px] text-[var(--primary-navy)]" strokeWidth={1.8} />
                    </span>
                    <span style={{ wordBreak: "keep-all" }}>{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mb-0 text-[20px] font-semibold leading-[1.5] text-[var(--primary-navy-dark)] md:text-[24px]" style={{ wordBreak: "keep-all" }}>
            {closing}
          </p>
        </div>
      </div>
    </section>
  );
}
