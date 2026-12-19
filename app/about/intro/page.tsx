import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { absoluteUrl } from "@/lib/site-url";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { K1_SIGN, K11_LONG, K12, K13, K14, K3 } from "@/lib/copy";

// 기관소개(원고 v5 §5-1 · 홈페이지 리뉴얼 R1).
const TITLE = "기관소개 | PLS영재교육";
const DESC = `${K1_SIGN} ${"설립이념과 두 과정을 소개합니다."}`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  keywords: ["PLS영재교육", "피엘에스영재교육", "영어 논서술형 문해력", "통합 정규 수업", "영어 문해력", "대치동 영어"],
  openGraph: { title: TITLE, description: DESC },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
  alternates: {
    canonical: "/about/intro",
  },
};

const LINKS = [
  { label: "미취학 수업 보기", href: "/preschool" },
  { label: "초등 수업 보기", href: "/elementary" },
  { label: "초등 과정의 쓰기 기준 보기", href: "/elementary/writing" },
];

function Watermark() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
      <div className="absolute top-1/2 left-1/2 h-[62%] w-[84%] -translate-x-1/2 -translate-y-1/2 opacity-[0.045]">
        <Image src="/images/faculty-bg-logo.png" alt="" fill className="object-contain" />
      </div>
    </div>
  );
}

function SectionHead({ label, title }: { label: string; title: string }) {
  return (
    <aside className="lg:sticky lg:top-[120px] lg:self-start">
      <p className="text-[13px] font-semibold tracking-[0.18em] text-[var(--text-steel)] uppercase">{label}</p>
      <h2
        className="mt-3 text-[30px] font-semibold leading-[1.2] tracking-[-0.02em] text-[var(--text-ink)] md:text-[40px]"
        style={{ wordBreak: "keep-all" }}
      >
        {title}
      </h2>
    </aside>
  );
}

export default function IntroPage() {
  const introSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: TITLE,
        description: DESC,
        url: absoluteUrl("/about/intro"),
        inLanguage: "ko-KR",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "홈",
            item: absoluteUrl("/"),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "기관소개",
            item: absoluteUrl("/about/intro"),
          },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[var(--bg-canvas)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(introSchema) }}
      />
      <Header />

      <section className="relative overflow-hidden pt-32 md:pt-36">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/about-intro-hero-bg.png"
            alt=""
            fill
            className="object-cover"
            priority
            aria-hidden
          />
        </div>
        <div className="relative mx-auto max-w-[1200px] px-6 pb-28 text-center md:px-8 md:pb-32">
          <div className="mx-auto inline-block rounded-2xl border border-white/70 bg-white/72 px-6 py-5 backdrop-blur-[1.5px]">
            <p className="mb-3 text-[12px] font-semibold tracking-[0.22em] text-[var(--primary-navy)]/70 uppercase">
              {"PLS영재교육"}
            </p>
            <h1
              className="mx-auto max-w-4xl text-[44px] font-semibold leading-[1.15] tracking-[-0.03em] text-[var(--primary-navy)] md:text-[72px]"
              style={{ wordBreak: "keep-all" }}
            >
              {"기관소개"}
            </h1>
            <p className="mt-4 text-[14px] text-[var(--primary-navy)]/65 md:text-[15px]">
              {"Phillips Academy of Little Scholars"}
            </p>
          </div>
        </div>
      </section>

      <section className="pt-6 pb-16 md:pt-10 md:pb-24">
        <div className="mx-auto max-w-[1200px] px-6 md:px-8">
          <div className="grid gap-10 lg:grid-cols-[minmax(240px,30%)_minmax(0,70%)] lg:gap-14">
            <SectionHead label={"Section 01"} title={"PLS영재교육 설립이념"} />
            <div className="relative overflow-hidden text-[17px] leading-[1.7] text-[var(--text-charcoal)] md:text-[18px]">
              <Watermark />
              <div className="relative z-[1]">
                <p className="mb-8 text-[20px] leading-[1.7] font-semibold tracking-[-0.01em] text-[var(--primary-navy)] md:text-[20px]">
                  {K1_SIGN} {"PLS영재교육은 아이가 읽은 것을 근거로 생각을 정리하고, 그 생각을 영어로 말하고 쓰는 힘을 가르칩니다."}
                </p>
                <p className="mb-8">
                  {K13} {K12}
                </p>
                <p className="mb-8">{"그래서 PLS영재교육의 수업은 네 기둥이 한 줄기로 이어집니다. 픽션 원서로 인물의 생각과 마음을 추론하며 영어로 토론하고, 논픽션에서 근거를 찾아 처음 읽는 글을 정확하게 읽고, 브레인스토밍으로 생각을 꺼내 엮고, 글 종류에 맞게 자기 문장으로 씁니다."}</p>
                <p className="mb-0">{K11_LONG}</p>
              </div>
            </div>
          </div>

          <hr
            style={{
              border: 0,
              height: "1px",
              backgroundColor: "var(--border-hairline)",
              margin: "80px 0",
            }}
          />

          <div className="grid gap-10 lg:grid-cols-[minmax(240px,30%)_minmax(0,70%)] lg:gap-14">
            <SectionHead label={"Section 02"} title={"두 과정, 한 줄기"} />
            <div className="relative overflow-hidden text-[17px] leading-[1.7] text-[var(--text-charcoal)] md:text-[18px]">
              <Watermark />
              <div className="relative z-[1]">
                <p className="mb-8 text-[20px] leading-[1.7] font-semibold tracking-[-0.01em] text-[var(--primary-navy)] md:text-[20px]">
                  {'미취학 과정은 픽션 원서로 토론하고 논픽션에서 근거를 찾아 "왜?"에 영어로 답하며, 자기 문장으로 쓰는 바탕을 닦습니다. 이 바탕이 초등 어학원과 학교 서술형으로 이어집니다.'}
                </p>
                <p className="mb-8">{"초등 과정은 근거로 읽고, 원서로 말하고, 초2부터는 설명문과 독서 논술까지 글 종류를 넓혀 씁니다. 초등 어학원과 학교 서술형이 묻는 같은 힘입니다."}</p>
                <p className="mb-8">
                  {K3[0]} {K14}
                </p>
                <div className="flex flex-wrap gap-x-6 gap-y-3">
                  {LINKS.map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[var(--primary-navy)] underline decoration-[var(--accent-gold)] decoration-2 underline-offset-[6px]"
                    >
                      {l.label}
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
