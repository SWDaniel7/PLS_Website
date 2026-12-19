// 미취학 쪽(원고 v5 §3 · 홈페이지 리뉴얼 R1) — 교육과정 탭 «미취학 과정». 이 쪽에는 시험·진학 계열 낱말을 두지 않습니다.
import type { Metadata } from "next";
import { BookOpen, Compass, HelpCircle, MessagesSquare, PenTool, Users } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProgramTabs from "@/components/ProgramTabs";
import Hero, { HeroNote, HeroText } from "@/components/Hero";
import ParentAnxietySection, { NavyBox } from "@/components/ParentAnxietySection";
import CoreProblemDarkSection from "@/components/CoreProblemDarkSection";
import PLSApproachSection, { WhiteBox } from "@/components/PLSApproachSection";
import FacultySection from "@/components/FacultySection";
import FinalCTASection from "@/components/FinalCTASection";
import { K1_SIGN, K10_CHIPS_PRESCHOOL, K10_STEP03, K10_STEP04, K11, K13, K2_PRESCHOOL, K3, K4, K4_MARKS, K6 } from "@/lib/copy";
import { FACULTY } from "@/lib/faculty";
import { CTA } from "@/lib/trial-apply-url";
import { REGISTRATION, TAGLINE } from "@/lib/site-info";

const TITLE = "미취학 영어 문해력 | PLS영재교육";
const DESC = '픽션 원서로 토론하고 논픽션에서 근거를 찾아 "왜?"에 영어로 답하며, 자기 문장으로 쓰는 바탕을 닦는 PLS영재교육 미취학 수업입니다. 1:1 트라이얼 수업에서 학부모님과 학습 로드맵을 세웁니다.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  keywords: ["PLS영재교육", "피엘에스영재교육"],
  alternates: { canonical: "/preschool" },
  openGraph: { title: TITLE, description: DESC, type: "website", locale: "ko_KR", siteName: "PLS영재교육", url: "/preschool" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
};

const num = (step: string) => step.slice(-2);

export default function PreschoolPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <ProgramTabs />

      {/* P1 · 히어로(그림 없이 남색 그라데이션) */}
      <Hero band={`${"Early Literacy"} · ${TAGLINE}`} title={["영유를 마치는 봄,", "아이 앞에 문이 하나 있습니다."]}>
        <HeroText lines={["그 문 앞에서는 처음 읽는 글에 자기 말로 답합니다.", K1_SIGN]} />
        <HeroNote text={REGISTRATION} />
      </Hero>

      {/* P2 · 학부모의 질문 */}
      <ParentAnxietySection
        kicker="Parent's Question"
        lead={"책도 많이 읽고, 영어로 말도 곧잘 하는데,"}
        title={["그 문 앞에 필요한 것은", "처음 읽는 글에 자기 말로 답하는 힘입니다."]}
        cardsLabel={"학부모님께서 자주 하시는 질문"}
        cards={[{ num: "01", title: "책은 많이 읽었는데, 이유를 물으면 왜 한마디일까?" }, { num: "02", title: "영어로 말은 하는데, 쓰기 앞에서는 왜 조용해질까?" }, { num: "03", title: "외운 문장 말고, 자기 문장은 언제 나올까?" }]}
        box={<NavyBox lines={["읽은 양과 외운 문장은 눈에 보입니다. 아이가 처음 보는 글에 어떻게 답하는지는 잘 보이지 않습니다.", "자기 말로 답하는 힘은 읽고, 이유를 말하고, 문장으로 옮기는 순서에서 자랍니다."]} />}
        aside={{ image: "/images/parent-anxiety.png" }}
      />

      {/* P3 · 기본 문해력 */}
      <CoreProblemDarkSection
        kicker={"Basic Literacy"}
        title={["그 힘은 픽션과 논픽션에서 근거를 찾고,", "적혀 있지 않은 것을 추론하며 자랍니다."]}
        body={["이야기에는 적혀 있지 않은 마음과 이유가, 정보를 다루는 글에는 답을 받치는 근거가 있습니다.", "아이는 픽션 원서에서 인물의 생각과 마음을 근거로 짚어 영어로 말하고, 논픽션에서는 답의 근거를 찾은 뒤, 그 생각을 자기 문장으로 옮깁니다."]}
        cardsLabel={"읽고, 말하고, 쓰는 한 줄기"}
        concepts={K2_PRESCHOOL.map((c, i) => ({ ...c, icon: [BookOpen, HelpCircle, MessagesSquare, PenTool][i] }))}
        quote={{ head: '"Why?"에 근거로 답하는 아이', body: ["근거를 짚어 말해 본 아이가, 그 생각을 문장으로 씁니다."] }}
      />

      {/* P4 · 한 수업 */}
      <PLSApproachSection
        kicker={"One Class"}
        title={["한 수업은", "읽고, 말하고, 쓰는 데까지 갑니다."]}
        body={"읽은 글 한 편이 아이의 문장 한 편이 되기까지, 네 걸음을 한 수업 안에서 지납니다."}
        cards={[
          { label: `${"Step 01"} · ${"Read"}`, number: num("Step 01"), icon: BookOpen, title: "읽고, 근거를 찾습니다", body: "픽션 원서와 논픽션을 함께 읽고, 답의 근거가 글 어디에 있는지 짚습니다.", chips: ["Fiction", "Non-fiction", "근거"] },
          { label: `${"Step 02"} · ${"Discuss"}`, number: num("Step 02"), icon: MessagesSquare, title: "원서로 토론합니다", body: "인물이 왜 그렇게 생각하고 느꼈는지 묻고, 아이는 이야기 속 근거로 영어로 답합니다.", chips: ["Why", "추론", "토론"] },
          { label: `${K10_STEP03.step} · ${K10_STEP03.tag}`, number: num(K10_STEP03.step), icon: HelpCircle, title: K10_STEP03.title, body: K10_STEP03.body, chips: K10_STEP03.chips },
          { label: `${K10_STEP04.step} · ${K10_STEP04.tag}`, number: num(K10_STEP04.step), icon: PenTool, title: K10_STEP04.title, body: K10_STEP04.body, chips: K10_CHIPS_PRESCHOOL },
        ]}
        below={<WhiteBox lines={["수업 안에서, 아이의 말이 멈추는 자리를 봅니다.", "다음 수업은 그 자리에서 이어 갑니다.", K11]} />}
      />

      {/* P5 · 무편집 원고 */}
      <ParentAnxietySection
        kicker="Unedited Writing"
        lead={"수업 안에서 쓴 글,"}
        title={["아이가 쓴 문장은", "손대지 않은 그대로 남습니다."]}
        cardsLabel={"수업에서 쓰는 글"}
        cards={[{ num: "01", title: "자기 말", body: "읽은 글을 자기 말로 다시 꺼냅니다." }, { num: "02", title: "근거", body: "문장에 왜 그런지, 글 속 근거를 붙입니다." }, { num: "03", title: "끝까지", body: "한 편의 글을 끝까지 씁니다." }]}
        aside={{ node: <NavyBox lines={K3} strong="first" /> }}
      />

      {/* P6 · 그다음 칸 */}
      <CoreProblemDarkSection
        tone="light"
        kicker={"Next Steps"}
        title={["이 바탕이", "초등 어학원과 학교 서술형으로 이어집니다."]}
        body={[K13, "쓰는 답은 처음 읽는 글에 자기 말로 답하던 바탕 위에 쌓입니다."]}
        chips={K4.map((k, i) => ({ mark: K4_MARKS[i], tag: k.stage, label: k.name, desc: k.desc, on: i === 0 }))}
      />

      {/* P7 · 가르치는 사람(이름 · 직함 · 대표 학력만) */}
      <FacultySection
        kicker="Faculty"
        title={["수업은 리딩과 라이팅을 가르쳐 온 강사가,", "로드맵은 원장이 직접 맡습니다."]}
        lead={FACULTY[0]}
        people={FACULTY.slice(1)}
        link={{ label: "가르치는 사람 모두 보기", href: "/about/faculty" }}
      />

      {/* P8 · 1:1 트라이얼 수업 */}
      <PLSApproachSection
        kicker={"1:1 Trial"}
        title={["1:1 트라이얼 수업은", "관찰 수업에서 학습 로드맵까지 이어집니다."]}
        body={K6}
        cards={[
          { label: "Fiction Discussion", number: "01", icon: BookOpen, title: "원서로 토론합니다", body: "아이와 픽션 원서를 함께 읽고, 이야기 속 이유를 두고 영어로 이야기합니다.", chips: ["1:1", "픽션 원서", "토론"] },
          { label: "Brainstorm & Write", number: "02", icon: PenTool, title: "말로 꺼내고 씁니다", body: "토론에서 나온 생각을 브레인스토밍으로 모으고, 아이가 자기 문장으로 씁니다.", chips: ["Brainstorming", "Writing", "관찰 수업"] },
          { label: "Parent Feedback", number: "03", icon: Users, title: "수업에서 본 것을 나눕니다", body: "아이가 처음 읽는 글 앞에서 자기 말로 어떻게 답했는지, 수업에서 본 장면을 학부모님과 함께 짚습니다.", chips: ["학부모 피드백", "관찰"] },
          { label: "Roadmap", number: "04", icon: Compass, title: "원장이 로드맵을 세웁니다", body: "별도 자리에서 원장이, 초등 어학원으로 이어지는 학습 로드맵을 학부모님과 세웁니다.", chips: ["원장", "학습 로드맵"] },
        ]}
      />

      {/* P9 · 끝 CTA */}
      <FinalCTASection title={["그 문까지의 길,", "아이를 직접 보고 그립니다."]} body={"아이를 1:1로 보고, 그 문까지 이어질 학습 로드맵을 학부모님과 함께 세웁니다."} cta={CTA.preschool} />

      <Footer />
    </main>
  );
}
