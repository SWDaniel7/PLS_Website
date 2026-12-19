// 서술형 쓰기 기준 쪽(원고 v6 §4W · 홈페이지 리뉴얼 R1) — 교육과정 탭 «초등 과정» 아래 · 그림 0.
import type { Metadata } from "next";
import { LayoutList, ListTree, Type } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProgramTabs from "@/components/ProgramTabs";
import Hero, { HeroButton, HeroChips, HeroText } from "@/components/Hero";
import CoreProblemDarkSection from "@/components/CoreProblemDarkSection";
import ParentAnxietySection, { NavyBox } from "@/components/ParentAnxietySection";
import PLSApproachSection, { WhiteBox } from "@/components/PLSApproachSection";
import FinalCTASection from "@/components/FinalCTASection";
import { K1_SIGN, K16 } from "@/lib/copy";
import { CTA } from "@/lib/trial-apply-url";

const TITLE = "서술형 쓰기 기준 | PLS영재교육";
const DESC = `${"PLS영재교육은 아이의 영어 글을 구성, 전개, 언어로 나눠 읽는 자체 쓰기 기준을 운영합니다."} ${K16}`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  keywords: ["PLS영재교육", "피엘에스영재교육"],
  alternates: { canonical: "/elementary/writing" },
  openGraph: { title: TITLE, description: DESC, type: "website", locale: "ko_KR", siteName: "PLS영재교육", url: "/elementary/writing" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
};

const num = (step: string) => step.slice(-2);

export default function ElementaryWritingPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <ProgramTabs />

      {/* W1 · 히어로(그림 없이 남색 그라데이션) */}
      <Hero band={`${"Writing Framework"} · ${"서술형 쓰기 기준"}`} title={["아이의 글을,", "하나의 기준으로 읽습니다."]}>
        <HeroText lines={["PLS영재교육은 아이의 영어 글을 읽는 자체 쓰기 기준을 세워 두고 수업에 씁니다.", K16, "아이가 수업에서 쓴 글은 그 잣대로 읽습니다.", K1_SIGN]} />
        <HeroChips items={["CCSS", "Anchor Papers", "Analytic Rubric", "Skill Ladder"]} />
        <HeroButton label={CTA.elementary.label} href={CTA.elementary.href} />
      </Hero>

      {/* W2 · 보는 것 */}
      <CoreProblemDarkSection
        kicker={"What We Read"}
        title={["그 기준은 글 한 편을", "세 영역으로 나눠 읽습니다."]}
        body={["한 점수로 뭉뚱그리지 않습니다. 미국 주 단위 쓰기 평가가 글을 나눠 읽는 영역별 분석 루브릭과 같은 꼴로, 구성과 전개와 언어를 따로 읽습니다."]}
        concepts={[
          { icon: LayoutList, label: "구성", caption: "Organization", desc: "글의 처음과 끝이 하나의 목적으로 묶였는지, 문단과 생각이 차례대로 이어지는지 읽습니다." },
          { icon: ListTree, label: "전개", caption: "Development", desc: "주장과 이야기를 이유와 근거와 장면으로 얼마나 풀어 갔는지 읽습니다." },
          { icon: Type, label: "언어", caption: "Language", desc: "낱말과 문장의 쓰임, 문법과 표기의 바름을 읽습니다." },
        ]}
        chipsLabel={"글의 종류마다 나눠 기록합니다"}
        chips={[{ label: "Opinion Writing" }, { label: "Creative Writing" }, { label: "Informative Writing" }, { label: "Response to Literature" }]}
      />

      {/* W3 · 잣대 */}
      <PLSApproachSection
        kicker={"Benchmarks"}
        title={["잣대는 미국 학생들이", "실제로 쓴 기준 글로 맞춰 두었습니다."]}
        body={"잣대를 맞출 때 기준 글이 정답 자리에 섭니다. 짐작으로 정한 정답이 아니라, 공개된 기준과 실제 답안입니다."}
        cards={[
          { title: "학년별 성취기준", body: "기준은 미국 공통 핵심 성취기준(CCSS)의 학년별 쓰기·언어 기준입니다.", chips: ["CCSS", "Writing", "Language"] },
          { title: "공개된 기준 글", body: "미국 주 단위 쓰기 평가가 그 학년 기준을 충족했다고 공개한 실제 학생 답안으로 잣대를 맞추고 확인했습니다.", chips: ["Anchor Papers"] },
          { title: "기준에 비춰 읽습니다", body: "다른 아이와 견주지 않습니다. 기준 글로 맞춰 둔 학년별 기준에 비춰 아이의 글을 읽습니다." },
        ]}
        below={
          <p className="mt-8 mb-0 text-center text-[15px] text-[var(--text-slate)]" style={{ wordBreak: "keep-all" }}>
            {"기준 글은 학년과 글 종류마다 모아 색인해 두었고, 공통 기준을 벗어난 자료와 근거가 엇갈리는 자료는 잣대의 정답에서 뺍니다."}
          </p>
        }
      />

      {/* W4 · 하나의 눈금(설계 범위) */}
      <CoreProblemDarkSection
        kicker={"One Continuum"}
        title={["그 눈금은 미국 학제의 첫 학년부터 마지막 학년까지,", "하나로 이어지도록 설계했습니다."]}
        body={[
          "학년이 올라가도 눈금을 갈아 끼우지 않습니다. 같은 아이의 글을 같은 잣대 위에서 이어 볼 수 있게 설계했습니다.",
          "학년마다의 기준은 CCSS 쓰기·언어 기준에 하나하나 맞춘 쓰기 기술의 사다리로 이어집니다. 문장을 쓰는 기술과 글을 짜는 기술, 두 갈래입니다.",
        ]}
        flow={[
          { label: "Kindergarten", caption: "미국 학제 첫 학년" },
          { label: "Elementary", caption: "초등" },
          { label: "Middle School", caption: "중등" },
          { label: "High School", caption: "고등" },
        ]}
        quote={{
          head: "지금 쓰는 범위와 설계해 둔 범위",
          body: ["기준 글로 잣대를 맞추고 확인해 둔 범위는 미국 학제의 유치원 학년부터 초등 중학년까지입니다. 그 위 학년은 같은 눈금과 사다리, 모아 둔 기준 글 위에 설계해 둔 범위입니다."],
        }}
      />

      {/* W5 · 읽는 순서 */}
      <PLSApproachSection
        kicker={"How a Piece Is Read"}
        title={["이 기준은 한 편의 글을,", "정해진 순서로 읽습니다."]}
        bg="canvas"
        cards={[
          { label: "Step 01", number: num("Step 01"), title: "쓴 그대로 받습니다", body: "수업 안에서 아이가 쓴 글을, 다듬지 않은 채 받습니다." },
          { label: "Step 02", number: num("Step 02"), title: "영역마다 나눠 읽습니다", body: "구성, 전개, 언어를 따로 읽습니다." },
          { label: "Step 03", number: num("Step 03"), title: "학년 기준에 비춰 봅니다", body: "기준 글로 맞추고 확인해 둔 학년별 기준에 비춰 읽습니다." },
          { label: "Step 04", number: num("Step 04"), title: "한 번의 값으로 정하지 않습니다", body: "읽는 과정 자체가 흔들림을 줄이도록 짜여 있고, 아이의 흐름은 글 한 편이 아니라 여러 편으로 봅니다." },
        ]}
        below={<WhiteBox lines={["글이 길다고, 같은 말을 늘렸다고 결과가 오르지 않도록 따로 확인해 두었습니다.", "어떤 기준 글로 잣대를 맞추고 확인했는지, 영역마다 무엇을 어떻게 보는지는 PLS영재교육의 내부 자료로 관리합니다."]} />}
      />

      {/* W6 · 돌려주는 방식 */}
      <ParentAnxietySection
        kicker={"Back to Class"}
        title={["읽은 결과는", "다음 수업으로 돌아갑니다."]}
        body={["초등 어학원 레벨테스트의 라이팅도, 학교 서술형도 결국 아이가 쓴 한 편의 글을 읽습니다.", "그래서 수업은 매 글을 기준 위에서 읽고, 다음 글을 준비합니다."]}
        cards={[
          { title: "다음에 익힐 기술", body: "사다리에서 아이가 다음에 익힐 문장 기술과 글 기술을 고릅니다." },
          { title: "첨삭의 방향", body: "첨삭은 그 기술을 향합니다. 아이의 문장을 대신 쓰지 않고, 다음에 도전할 문장을 짚습니다." },
          { title: "쓰기 이력", body: "글을 쓸 때마다 영역별 기록이 쌓여, 강사가 아이의 쓰기 흐름을 이어서 봅니다." },
        ]}
        bg="soft"
      />

      {/* W7 · 한계 */}
      <ParentAnxietySection
        title={["이 기준이 말하는 것과", "말하지 않는 것."]}
        box={
          <NavyBox
            lines={[
              "이 기준은 PLS영재교육이 수업을 위해 세운 자체 기준입니다.",
              "공식 시험의 점수도, 외부 기관이 매긴 결과도 아닙니다.",
              "수업 안에서 생각을 모은 뒤 쓴 글이라, 시험장에서 바로 쓰는 글과 조건이 다릅니다.",
              "한 편의 글을 읽은 것은, 그 글을 쓴 때의 모습입니다.",
              "아이의 글은 강사가 이 기준을 바탕으로 검토하고, 그 기록으로 다음 수업을 정합니다.",
            ]}
            strong="none"
          />
        }
      />

      {/* W8 · 끝 CTA */}
      <FinalCTASection
        title={["논서술형 라이팅은", "아이가 쓴 글에서 시작합니다."]}
        body={"판독에서도 아이의 글은 이 기준으로 읽고, 수업을 시작할 자리를 함께 정합니다."}
        cta={CTA.elementary}
        link={{ label: "초등 과정 보기", href: "/elementary" }}
      />

      <Footer />
    </main>
  );
}
