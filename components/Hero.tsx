// 히어로 꼴(전면 배경 + 남색 그라데이션 · 왼쪽 h1 · 본문 · 아래 띠) — 글은 쪽이 넘깁니다(홈페이지 리뉴얼 R1).
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

const GRADIENT =
  "linear-gradient(90deg, rgba(11,28,57,0.78) 0%, rgba(11,28,57,0.50) 40%, rgba(11,28,57,0.22) 70%, rgba(11,28,57,0.05) 100%)";

export default function Hero({
  image,
  band,
  title,
  children,
  wide = false,
}: {
  /** 배경 그림(없으면 그림 없이 남색 그라데이션만). */
  image?: string;
  /** 아래 띠 글. */
  band: string;
  title: [string, string];
  children: ReactNode;
  /** 본문 폭을 넓힘(갈래 카드 둘을 가로로 둘 때). */
  wide?: boolean;
}) {
  return (
    <section className="relative min-h-screen flex flex-col justify-between">
      {image ? (
        <div
          className="absolute inset-0 bg-cover bg-no-repeat [background-position:61%_30%] md:[background-position:50%_50%]"
          style={{ backgroundImage: `url('${image}')` }}
        >
          <div className="absolute inset-0" style={{ background: GRADIENT }} />
        </div>
      ) : (
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(135deg, var(--primary-navy-dark) 0%, var(--primary-navy) 100%)" }}
        />
      )}

      <div className="relative z-10 flex-1 flex items-center">
        <div className="w-full max-w-7xl mx-auto px-6 md:px-8 lg:px-12 py-24 md:py-32">
          <div className={wide ? "max-w-3xl" : "max-w-lg"}>
            <h1
              className="text-[26px] sm:text-3xl md:text-4xl lg:text-[44px] font-semibold text-white leading-[1.25] tracking-[-0.02em] mb-4 md:mb-6"
              style={{ wordBreak: "keep-all" }}
            >
              {title[0]}
              <br />
              {title[1]}
            </h1>
            {children}
          </div>
        </div>
      </div>

      <div className="relative z-10 w-full border-t border-white/20">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 py-4 md:py-6">
          <p className="mb-0 text-xs sm:text-sm tracking-[0.15em] text-white/60 font-light uppercase text-center md:text-left">
            {band}
          </p>
        </div>
      </div>
    </section>
  );
}

/** 히어로 본문 줄들(한 줄 = 한 문단). */
export function HeroText({ lines }: { lines: string[] }) {
  return (
    <div className="mb-6 space-y-2 md:mb-8">
      {lines.map((l) => (
        <p key={l} className="mb-0 text-sm sm:text-base md:text-lg text-white/80 leading-relaxed" style={{ wordBreak: "keep-all" }}>
          {l}
        </p>
      ))}
    </div>
  );
}

export function HeroChips({ items }: { items: string[] }) {
  return (
    <div className="mb-6 flex flex-wrap gap-2">
      {items.map((t) => (
        <span
          key={t}
          className="rounded-full border border-white/30 bg-white/10 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-white backdrop-blur-sm"
        >
          {t}
        </span>
      ))}
    </div>
  );
}

/** 히어로 안 금색 단추(신청서 · 새 창). */
export function HeroButton({ label, href }: { label: string; href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group inline-flex items-center gap-1.5 px-4 py-2 sm:px-5 sm:py-2.5 bg-[var(--accent-gold)] text-[var(--primary-navy-dark)] rounded-full font-semibold text-xs sm:text-sm shadow-[0_4px_12px_rgba(11,28,57,0.18)] transition-all duration-300 hover:bg-[#c9a673] hover:shadow-[0_10px_24px_rgba(212,180,131,0.45)] active:translate-y-[1px] active:scale-[0.98]"
    >
      {label}
      <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-1" />
    </a>
  );
}

/** 금색 점 + 작은 줄(등록번호 줄 · 단추 아래 줄). */
export function HeroNote({ text }: { text: string }) {
  return (
    <p
      className="mt-4 mb-0 flex items-center gap-2 text-[12px] sm:text-[13px] tracking-[-0.005em] text-white/75"
      style={{ wordBreak: "keep-all" }}
    >
      <span aria-hidden className="inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full" style={{ background: "var(--accent-gold)" }} />
      {text}
    </p>
  );
}
