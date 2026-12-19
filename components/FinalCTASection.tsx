// 남색 끝 띠 꼴(금색 점선 · h2 둘째 줄 금색 · 한 줄 · 단추) — 글·단추는 쪽이 넘깁니다(홈페이지 리뉴얼 R1).
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function FinalCTASection({
  id = "final-cta",
  title,
  body,
  cta,
  link,
  children,
}: {
  id?: string;
  title: [string, string];
  body?: string;
  cta?: { label: string; href: string };
  /** 단추 아래 글자 링크(쪽 사이 이동). */
  link?: { label: string; href: string };
  /** 단추 대신 들어가는 카드 줄(첫 화면 갈래 관문 둘). */
  children?: ReactNode;
}) {
  return (
    <section id={id} className="cta-section scroll-mt-24 md:scroll-mt-16">
      <div className="cta-container">
        <div className="mb-8 flex items-center justify-center gap-3">
          <span className="h-px w-12" style={{ background: "rgba(212,180,131,0.55)" }} />
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--accent-gold)" }} />
          <span className="h-px w-12" style={{ background: "rgba(212,180,131,0.55)" }} />
        </div>

        <h2
          className="mb-4 font-semibold text-white"
          style={{ fontSize: "clamp(28px, 4vw, 42px)", lineHeight: 1.4, letterSpacing: "-0.02em", wordBreak: "keep-all" }}
        >
          {title[0]}
          <br />
          <span style={{ color: "var(--accent-gold)" }}>{title[1]}</span>
        </h2>

        {body && (
          <p className="mb-10" style={{ fontSize: "clamp(15px, 2vw, 18px)", color: "rgba(255, 255, 255, 0.9)", wordBreak: "keep-all" }}>
            {body}
          </p>
        )}

        {children}

        {cta && (
          <a href={cta.href} target="_blank" rel="noreferrer" className="cta-button">
            <span>{cta.label}</span>
            <ArrowRight className="h-5 w-5" aria-hidden strokeWidth={2.25} />
          </a>
        )}

        {link && (
          <p className="mt-8 mb-0">
            <Link
              href={link.href}
              className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-white/90 underline decoration-[var(--accent-gold)] decoration-2 underline-offset-[6px]"
            >
              {link.label}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}
