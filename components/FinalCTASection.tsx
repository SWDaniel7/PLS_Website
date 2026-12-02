"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TRIAL_APPLY_URL_HOME } from "@/lib/trial-apply-url";

export default function FinalCTASection() {
  return (
    <section id="final-cta" className="cta-section scroll-mt-24 md:scroll-mt-16">
      <div className="cta-container">
        <div className="reveal-body mb-8 flex items-center justify-center gap-3">
          <span
            className="h-px w-12"
            style={{ background: "rgba(212,180,131,0.55)" }}
          />
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ background: "var(--accent-gold)" }}
          />
          <span
            className="h-px w-12"
            style={{ background: "rgba(212,180,131,0.55)" }}
          />
        </div>

        <h2
          className="reveal-title mb-10 font-semibold text-white"
          style={{
            fontSize: "clamp(28px, 4vw, 42px)",
            lineHeight: 1.4,
            letterSpacing: "-0.02em",
            wordBreak: "keep-all",
          }}
        >
          &ldquo;지금 우리 아이에게 필요한 건,
          <br />
          더 많은 수업이 아니라{" "}
          <span style={{ color: "var(--accent-gold)" }}>
            &lsquo;정확한 방향&rsquo;
          </span>
          입니다.&rdquo;
        </h2>

        <p
          className="reveal-body mb-4"
          style={{
            fontSize: "clamp(15px, 2vw, 18px)",
            color: "rgba(255, 255, 255, 0.9)",
            wordBreak: "keep-all",
          }}
        >
          아이의 현재 위치와 다음 단계가 궁금하시다면, 리딩·라이팅 판독으로
          정확히 확인해보세요.
        </p>
        <p
          className="reveal-body mb-14"
          style={{
            fontSize: "clamp(13px, 1.8vw, 15px)",
            color: "rgba(255, 255, 255, 0.6)",
            wordBreak: "keep-all",
          }}
        >
          수업 등록과 상담은 리딩·라이팅 판독에서 시작됩니다. 판독 결과를 바탕으로 한 분 한 분
          정확히 안내드립니다.
        </p>

        <Link
          href={TRIAL_APPLY_URL_HOME}
          target="_blank"
          rel="noreferrer"
          className="cta-button reveal-body"
        >
          <span>판독 신청</span>
          <ArrowRight
            className="h-5 w-5"
            aria-hidden
            strokeWidth={2.25}
          />
        </Link>
      </div>
    </section>
  );
}
