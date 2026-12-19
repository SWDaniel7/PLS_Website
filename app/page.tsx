// plsprep.com 첫 화면(원고 v5 §2 · 홈페이지 리뉴얼 R1) — 갈래 선택 둘 · 공통 문구는 lib/copy.ts 를 부릅니다.
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, MessagesSquare, Newspaper, PenTool } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HomeScrollTop from "@/components/HomeScrollTop";
import Hero, { HeroNote, HeroText } from "@/components/Hero";
import ParentAnxietySection, { NavyBox } from "@/components/ParentAnxietySection";
import CoreProblemDarkSection from "@/components/CoreProblemDarkSection";
import FacultySection from "@/components/FacultySection";
import FinalCTASection from "@/components/FinalCTASection";
import { K1_LINK_A, K1_LINK_B, K1_SIGN, K11, K12, K13, K2_COMMON, K3, K4, K6, K7 } from "@/lib/copy";
import { FACULTY } from "@/lib/faculty";
import { CTA } from "@/lib/trial-apply-url";
import { KAKAO_URL, REGISTRATION, TAGLINE } from "@/lib/site-info";

const DESC = `${K1_SIGN} ${K1_LINK_A} ${K1_LINK_B}`;

export const metadata: Metadata = {
  title: { absolute: "PLS영재교육" },
  description: DESC,
  keywords: ["PLS영재교육", "피엘에스영재교육"],
  alternates: { canonical: "/" },
  openGraph: { title: "PLS영재교육", description: DESC, type: "website", locale: "ko_KR", siteName: "PLS영재교육", url: "/" },
  twitter: { card: "summary_large_image", title: "PLS영재교육", description: DESC },
};

const BRANCHES = [
  { head: "영유 재원 · 미취학", line: '원서를 읽고 "왜?"에 영어로 답하며, 초등 어학원으로 이어지는 바탕을 닦습니다.', more: "미취학 수업 보기", href: "/preschool" },
  { head: "초등", line: "상위 어학원 입학과 학교 서술형, 둘 다 쓰는 답을 묻습니다. 서술형 리딩에서 서술형 영어까지 갑니다.", more: "초등 수업 보기", href: "/elementary" },
];

const CONCEPT_ICONS = [BookOpen, Newspaper, MessagesSquare, PenTool];

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />

      {/* H1 · 히어로 + 갈래 선택 둘 */}
      <Hero image="/images/hero-students.png" band={TAGLINE} title={["읽고, 생각하고,", "자기 문장으로 씁니다."]} wide>
        <HeroText lines={[K1_SIGN, K1_LINK_A, K1_LINK_B]} />
        <p className="mb-3 text-[13px] font-semibold tracking-[-0.005em] text-white/90 sm:text-sm">{"우리 아이에게 맞는 과정을 고르세요."}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {BRANCHES.map((b) => (
            <div key={b.href} className="flex flex-col rounded-2xl bg-[rgba(11,28,57,0.45)] p-4 ring-1 ring-white/20 backdrop-blur-sm md:p-5">
              <div className="mb-1.5 flex items-center gap-2">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--accent-gold)" }} />
                <span className="text-[11px] font-semibold tracking-[0.16em] text-white/70 uppercase">{b.head}</span>
              </div>
              <p className="mb-3 text-[13.5px] font-medium leading-[1.55] text-white md:text-[14.5px]" style={{ wordBreak: "keep-all" }}>
                {b.line}
              </p>
              <Link
                href={b.href}
                className="mt-auto inline-flex items-center gap-1.5 self-start rounded-full border border-[var(--accent-gold)] px-4 py-2 text-[13px] font-semibold text-[var(--accent-gold)]"
              >
                {b.more}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden strokeWidth={2.25} />
              </Link>
            </div>
          ))}
        </div>
        <HeroNote text={REGISTRATION} />
      </Hero>

      {/* H2 · 학부모의 질문 */}
      <ParentAnxietySection
        kicker="Parent's Question"
        lead={"읽기는 되는데,"}
        title={["쓰는 답은", "왜 어려울까요?"]}
        cards={[{ title: "진도는 나가는데, 왜 틀릴까?" }, { title: "답이 글에 없으면 왜 막힐까?" }, { title: "말은 잘하는데, 왜 쓰기는 안 될까?" }]}
        box={<NavyBox lines={["진도와 단어량은 눈에 보입니다. 아이의 생각이 어디에서 멈추는지는 잘 보이지 않습니다.", K12]} />}
        aside={{ image: "/images/parent-anxiety.png" }}
      />

      {/* H3 · 한 줄기 수업 */}
      <CoreProblemDarkSection
        kicker={"서술형 리딩 · 서술형 영어"}
        title={["고르는 답이 아니라,", "쓰는 답을 준비합니다."]}
        body={[K13, "쓰는 답은 읽은 것을 근거로, 자기 문장으로 답하기를 요구합니다. PLS영재교육의 수업은 읽기에서 라이팅까지 한 줄기로 이어집니다."]}
        cardsLabel={"하나로 이어진 수업"}
        concepts={K2_COMMON.map((c, i) => ({ ...c, icon: CONCEPT_ICONS[i] }))}
        chipsLabel={"한 칸씩 쌓습니다"}
        chips={K4.map((k) => ({ tag: k.stage, label: k.name, desc: k.desc }))}
      />

      {/* H4 · 무편집 원고 맛보기 */}
      <ParentAnxietySection
        kicker="Unedited Writing"
        lead={"수업 안에서 쓴 글,"}
        title={["아이가 쓴", "그대로 남깁니다."]}
        cardsLabel={"수업에서 하는 것"}
        cards={[
          { title: "한 편을 깊이 읽습니다", body: "한 편의 글을 끝까지 따라가며 읽습니다." },
          { title: "말로 먼저 꺼냅니다", body: "쓰기 전에 생각과 이유를 말하며 흐름을 잡습니다." },
          { title: "자기 문장으로 씁니다", body: "스스로 잡은 구조와 아이디어를 자기 문장으로 옮깁니다." },
        ]}
        aside={{ node: <NavyBox lines={K3} strong="first" /> }}
      />

      {/* H5 · 강사 맛보기 */}
      <FacultySection
        kicker="Faculty"
        title={["수업을 설계한 사람이", "직접 가르칩니다."]}
        sub={K11}
        people={FACULTY}
        link={{ label: "강사 소개 전체 보기", href: "/about/faculty" }}
      />

      {/* H6 · 바닥 신청 띠(갈래 관문 둘) */}
      <FinalCTASection id="apply" title={["아이마다", "첫걸음이 다릅니다."]} body={"신청은 아이에게 맞는 쪽에서 시작합니다."}>
        <div className="mx-auto grid max-w-3xl gap-4 text-left sm:grid-cols-2">
          {[
            { head: "영유 재원 · 미취학", line: K6, cta: CTA.preschool },
            { head: "초등", line: K7, cta: CTA.elementary, more: { label: "초등 과정의 진학 사실 보기", href: "/elementary#results" } },
          ].map((c) => (
            <div key={c.cta.label} className="flex flex-col rounded-2xl bg-white/[0.04] p-6 ring-1 ring-white/10">
              <div className="mb-2 flex items-center gap-2">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--accent-gold)" }} />
                <span className="text-[11px] font-semibold tracking-[0.16em] text-white/55 uppercase">{c.head}</span>
              </div>
              <p className="mb-5 text-[15px] font-medium text-white" style={{ wordBreak: "keep-all" }}>
                {c.line}
              </p>
              <a
                href={c.cta.href}
                target="_blank"
                rel="noreferrer"
                className="mt-auto inline-flex items-center justify-center gap-2 self-start rounded-full border border-[var(--accent-gold)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-gold)]"
              >
                {c.cta.label}
                <ArrowRight className="h-4 w-4" aria-hidden strokeWidth={2.25} />
              </a>
              {c.more && (
                <Link href={c.more.href} className="mt-4 text-[13px] text-white/75 underline underline-offset-4">
                  {c.more.label}
                </Link>
              )}
            </div>
          ))}
        </div>
        <p className="mt-8 mb-0" style={{ fontSize: "clamp(13px, 1.8vw, 15px)", color: "rgba(255, 255, 255, 0.6)" }}>
          {"수업 문의"} ·{" "}
          <a href={KAKAO_URL} target="_blank" rel="noreferrer" className="underline underline-offset-4" style={{ color: "rgba(255,255,255,0.9)" }}>
            {"카카오톡 채널 「PLS영재교육」"}
          </a>
        </p>
      </FinalCTASection>

      <Footer />
      <HomeScrollTop />
    </main>
  );
}
