// 초등 쪽(원고 v5 §4 · 홈페이지 리뉴얼 R1) — 교육과정 탭 «초등 과정».
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, MessagesSquare, Newspaper, PenTool, Search } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProgramTabs from "@/components/ProgramTabs";
import Hero, { HeroButton, HeroChips, HeroNote, HeroText } from "@/components/Hero";
import CoreProblemSection from "@/components/CoreProblemSection";
import CoreProblemDarkSection from "@/components/CoreProblemDarkSection";
import ParentAnxietySection, { NavyBox } from "@/components/ParentAnxietySection";
import PLSApproachSection, { WhiteBox } from "@/components/PLSApproachSection";
import CaseStudySection from "@/components/CaseStudySection";
import FinalCTASection from "@/components/FinalCTASection";
import {
  K1_LINK_B,
  K1_SIGN,
  K10_CHIPS_ELEMENTARY,
  K10_STEP03,
  K10_STEP04,
  K11_LONG,
  K11B,
  K15_BODY,
  K15_CARDS,
  K15_HEAD,
  K2_COMMON,
  K3,
  K7,
} from "@/lib/copy";
import { CTA } from "@/lib/trial-apply-url";

const TITLE = "초등 과정 · 통합형 영어 논서술형 문해력 수업 | PLS영재교육";
const DESC = `${"상위 어학원 입학과 학교 서술형은 쓰는 답을 묻습니다. PLS영재교육 초등 과정은 논픽션에서 근거를 찾고, 원서로 토론하고, 브레인스토밍으로 생각을 엮어 글 종류에 맞게 씁니다."} ${K7}`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  keywords: ["PLS영재교육", "피엘에스영재교육"],
  alternates: { canonical: "/elementary" },
  openGraph: { title: TITLE, description: DESC, type: "website", locale: "ko_KR", siteName: "PLS영재교육", url: "/elementary" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
};

const num = (step: string) => step.slice(-2);

export default function ElementaryPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <ProgramTabs />

      {/* E1 · 히어로 */}
      <Hero image="/images/hero-background.png" band={"Elementary · 초등 과정"} title={["시험은 사라지지 않았습니다.", "쓰는 답으로 자리를 옮겼습니다."]}>
        <HeroText lines={["초등 어학원 레벨테스트도, 학교 서술형도 고르는 답에서 쓰는 답으로 오고 있습니다. 고교 내신은 등급제가 바뀌고 서술형이 늘고 있습니다.", "레벨테스트의 필기와 인터뷰도, 학교 서술형도 같은 힘을 묻습니다.", K1_LINK_B, K1_SIGN, "PLS영재교육의 초등 과정은 근거로 읽고, 원서로 말하고, 글 종류에 맞게 쓰는 데까지 갑니다."]} />
        <HeroChips items={["필기 리딩", "인터뷰", "라이팅", "학교 서술형"]} />
        <HeroButton label={CTA.elementary.label} href={CTA.elementary.href} />
        <HeroNote text={"초등 과정의 수업은 아이의 리딩과 라이팅을 1:1로 읽는 판독에서 시작합니다."} />
      </Hero>

      {/* E2 · 바뀐 리딩 */}
      <CoreProblemSection
        kicker={"What Changed"}
        title={["상위 어학원의 리딩도", "이제 쓰는 답을 묻습니다."]}
        body={"상위 어학원의 레벨테스트는 필기에서 시작합니다. 그 리딩이 고르는 답에서 문장으로 쓰는 답으로 바뀌었습니다. 라이팅은 한 항목만 잘해서는 넘지 못하도록 짜여 있습니다."}
        columns={[
          { name: "고르는 답", items: ["진도", "단어량", "푼 문제집", "맞힌 개수"] },
          { name: "쓰는 답", items: ["근거", "이유", "자기 문장", "처음 읽는 글"] },
        ]}
        closing={"맞힌 개수는 늘어도, 쓰는 답은 따로 자랍니다."}
      />

      {/* E3 · 인터뷰 */}
      <CoreProblemDarkSection
        kicker={"The Final Step"}
        title={["필기 다음에는", "인터뷰가 있습니다."]}
        body={["필기를 지나도 마지막은 아이가 직접 말하는 자리입니다. 반을 나누는 기준에도 말하기가 들어갑니다."]}
        flow={[
          { label: "필기", caption: "Written" },
          { label: "인터뷰", caption: "Interview" },
        ]}
        quote={{ head: "처음 받는 질문 앞에서", body: ["외워 둔 문장은 처음 받은 질문에 답하지 못합니다. 원서 토론에서 인물의 생각과 마음을 근거로 말해 본 아이가 답합니다."] }}
      />

      {/* E4 · 변별 */}
      <ParentAnxietySection
        kicker={"Where It Splits"}
        title={["갈리는 자리는", "적혀 있지 않은 것을, 적혀 있는 근거로 답하는 문항입니다."]}
        cards={[{ num: "01", title: "이야기를 따라 읽는 힘", body: "무슨 일이 있었는지, 누가 무엇을 했는지 따라갑니다." }, { num: "02", title: "적혀 있지 않은 것을 근거로 답하는 힘", body: "왜 그랬는지 묻는 질문에, 글 속 문장을 짚어 이유를 댑니다." }]}
        closing={"두 힘은 다릅니다. 다 읽었다는 아이가 왜냐는 질문에 한마디로 멈추는 것은 이 차이 때문입니다."}
        aside={{ image: "/images/parent-anxiety-detail.png" }}
      />

      {/* E5 · 근거 */}
      <CoreProblemDarkSection
        kicker={"Evidence"}
        title={["그래서 정규반은", "읽을 때마다 답의 근거를 글에서 짚습니다."]}
        concepts={K2_COMMON.slice(0, 2).map((c, i) => ({ ...c, icon: [BookOpen, Newspaper][i] }))}
        quote={{ head: "수업에서 가장 자주 듣는 질문", body: ['"Where does it say that?"', "어디에 그렇게 쓰여 있어?"] }}
        after={"논픽션에서 짚은 근거와 원서 토론에서 꺼낸 생각은 라이팅으로 이어집니다."}
      />

      {/* E6 · 한 회차 수업 */}
      <PLSApproachSection
        kicker={"One Class"}
        title={["짚은 근거는 토론에서 말이 되고,", "라이팅에서 자기 문장이 됩니다."]}
        body={"읽은 글 한 편이 자기 문장의 글 한 편이 되기까지, 한 수업 안에서 이어집니다."}
        cards={[
          { label: `${"Step 01"} · ${"Read"}`, number: num("Step 01"), icon: Search, title: "읽고, 근거를 찾습니다", body: "처음 읽는 논픽션을 정확하게 읽고, 답의 근거를 짚어 적혀 있지 않은 것을 추론합니다.", chips: ["Non-fiction", "근거", "추론"] },
          { label: `${"Step 02"} · ${"Discuss"}`, number: num("Step 02"), icon: MessagesSquare, title: "원서로 토론합니다", body: "픽션 원서 속 인물의 생각과 마음을 근거로 짚어 영어로 말합니다. 이 말하기가 인터뷰로 이어집니다.", chips: ["Fiction", "토론", "Speaking"] },
          { label: `${K10_STEP03.step} · ${K10_STEP03.tag}`, number: num(K10_STEP03.step), icon: BookOpen, title: K10_STEP03.title, body: K10_STEP03.body, chips: K10_STEP03.chips },
          { label: `${K10_STEP04.step} · ${K10_STEP04.tag}`, number: num(K10_STEP04.step), icon: PenTool, title: K10_STEP04.title, body: K10_STEP04.body, chips: K10_CHIPS_ELEMENTARY },
        ]}
        below={<WhiteBox lines={["수업 안에서, 생각이 멈추는 자리를 읽습니다.", "아이의 생각이 어디에서 멈추는지 읽어 다음 수업을 설계합니다. 수업의 과정은 가정에 글로 전합니다.", K11_LONG, K11B]} />}
      />

      {/* E7 · 무편집 원고 + 서술형 쓰기 기준 쪽 다리 줄 */}
      <ParentAnxietySection
        kicker={"Unedited Writing"}
        title={["그 문장은", "손대지 않은 그대로 남습니다."]}
        aside={{
          node: (
            <>
              <NavyBox lines={K3} strong="first" />
              <p className="mt-5 mb-0">
                <Link
                  href="/elementary/writing"
                  className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[var(--primary-navy)] underline decoration-[var(--accent-gold)] decoration-2 underline-offset-[6px]"
                >
                  {"아이의 글을 읽는 기준 보기"}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </p>
            </>
          ),
        }}
      />

      {/* E8 · 진학 사실 */}
      <CaseStudySection id="results" kicker={"Proven Results"} title={"결과는 따라옵니다."} head={K15_HEAD} body={K15_BODY} cards={K15_CARDS} />

      {/* E9 · 판독 */}
      <PLSApproachSection
        kicker={"Reading · Writing Review"}
        title={["단기 점수로는 닿지 않습니다.", "그래서 먼저 아이의 지금을 읽습니다."]}
        body={"쓰는 답은 몇 번의 연습으로 생기지 않습니다. 그래서 상위 어학원이 묻는 쓰는 답 앞에서, 아이의 리딩과 라이팅이 어디에서 멈추는지 먼저 읽습니다."}
        cards={[
          { title: "1:1로 읽습니다", body: "아이의 리딩과 라이팅을 1:1로 읽습니다. 고른 답보다 쓴 답에서 생각이 어디까지 가는지 봅니다.", chips: ["리딩", "라이팅", "1:1"] },
          { title: "리포트로 돌려드립니다", body: "읽은 것을 리포트로 정리해 드립니다. 아이의 글과 답에서 본 것을 그대로 적습니다.", chips: ["판독 리포트"] },
          { title: "컨설팅에서 방향을 세웁니다", body: "리포트를 두고 학부모님과 학습 방향을 함께 세웁니다. 수업은 이 방향에서 시작합니다.", chips: ["1:1 컨설팅", "학습 방향"] },
        ]}
        below={<NavyBox className="mt-8 md:mt-10" head={"판독 리포트에 담는 것"} lines={["아이가 쓴 답과 글을 그대로 옮깁니다.", "적혀 있지 않은 것을 묻는 질문에서, 생각이 어디에서 멈췄는지 적습니다.", "수업이 어디에서 시작할지 적습니다."]} strong="none" />}
      />

      {/* E10 · 끝 CTA */}
      <FinalCTASection title={["아이의 리딩과 라이팅을", "1:1로 읽는 데서 시작합니다."]} body={"초등 과정의 수업과 상담은 리딩·라이팅 판독에서 시작합니다. 판독 리포트를 두고 한 분 한 분 방향을 안내합니다."} cta={CTA.elementary} />

      <Footer />
    </main>
  );
}
