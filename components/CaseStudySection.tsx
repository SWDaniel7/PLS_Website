// 진학 사실 꼴(왼쪽 상자 글 + 오른쪽 결과 카드 · 글 카드만) — 글은 lib/copy.ts K15 를 쪽이 넘깁니다(홈페이지 리뉴얼 R1).

export default function CaseStudySection({
  id,
  kicker,
  title,
  head,
  body,
  cards,
}: {
  id?: string;
  kicker: string;
  title: string;
  head: string;
  body: string;
  cards: { tag: string; big: string; label: string }[];
}) {
  return (
    <section id={id} className="scroll-mt-28 py-16 md:py-24 lg:py-[100px]" style={{ backgroundColor: "var(--bg-canvas)" }}>
      <div className="container mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
        <div className="mb-10 md:mb-14">
          <span className="section-kicker mb-5">{kicker}</span>
          <h2 className="text-[28px] font-semibold leading-[1.3] tracking-[-0.02em] text-[var(--text-ink)] md:text-[42px]" style={{ wordBreak: "keep-all" }}>
            <span className="highlight highlight-light">{title}</span>
          </h2>
        </div>

        <div className="overflow-hidden rounded-3xl border border-[var(--border-hairline)]" style={{ backgroundColor: "var(--bg-surface-soft)" }}>
          <div className="grid gap-10 p-8 md:p-12 lg:grid-cols-12 lg:gap-12 lg:p-14">
            <div className="lg:col-span-6">
              <span
                className="mb-5 inline-block bg-white px-3 py-1.5 text-[13px] font-semibold text-[var(--primary-navy)] shadow-[0_2px_8px_rgba(18,44,81,0.06)]"
                style={{ borderRadius: "8px" }}
              >
                {head}
              </span>
              <p className="mb-0 text-[15px] leading-relaxed text-[var(--text-charcoal)] md:text-base" style={{ wordBreak: "keep-all" }}>
                {body}
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="grid gap-4 sm:grid-cols-2">
                {cards.map((card) => (
                  <div key={card.label} className="rounded-2xl border border-[var(--border-hairline)] bg-white p-6 md:p-7">
                    <p className="mb-2 text-[11px] font-semibold tracking-[0.18em] text-[var(--accent-gold)] uppercase">{card.tag}</p>
                    <p className="mb-2 whitespace-nowrap text-[36px] font-semibold leading-none text-[var(--primary-navy)] md:text-[44px]" style={{ letterSpacing: "-0.02em" }}>
                      {card.big}
                    </p>
                    <div className="mb-3 h-px w-10 bg-[var(--accent-gold)]" />
                    <p className="mb-0 text-[13px] leading-relaxed text-[var(--text-slate)] md:text-sm" style={{ wordBreak: "keep-all" }}>
                      {card.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
