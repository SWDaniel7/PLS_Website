// 공통 문구 블록 한 곳(원고 v7 §6 K1~K4 · K6 · K7 · K10~K16 · 홈페이지 리뉴얼 R1). 쪽 파일은 부르기만 한다.
// 글자는 원고(sha 고정본) 그대로 — 고칠 때는 원고를 먼저 고친다.

/** K1 간판 · 연결 부제 a · b */
export const K1_SIGN = "PLS영재교육은 대치동의 영어 논서술형 문해력 학원입니다.";
export const K1_LINK_A = "초등 어학원이 묻는 것도, 학교 서술형이 묻는 것도 같은 힘입니다.";
export const K1_LINK_B = "읽은 것을 근거로, 말로도 글로도 자기 문장으로 답하는 힘입니다.";

export type ConceptCard = { axis: string; label: string; caption: string; desc: string };
/** K2 한 줄기 카드 — 공통 판(넷) · 미취학 판(넷째 카드는 공통 판 넷째 줄을 함께 부름) */
export const K2_COMMON: ConceptCard[] = [{ axis: "읽기·말하기", label: "픽션 원서 토론", caption: "Fiction Discussion", desc: "인물의 생각과 마음을 이야기 속 근거로 추론하고, 영어로 말하며 토론합니다." }, { axis: "읽기", label: "논픽션 근거 찾기", caption: "Non-fiction", desc: "처음 읽는 글을 정확하게 읽고, 답의 근거를 글에서 짚어 추론합니다." }, { axis: "구조화", label: "브레인스토밍", caption: "Brainstorming", desc: "쓰기 전에 생각을 꺼내고, 고르고, 차례로 엮습니다." }, { axis: "쓰기", label: "글 종류별 라이팅", caption: "Writing", desc: "Creative·Opinion에서 설명문과 독서 논술까지, 글 종류에 맞게 자기 문장으로 씁니다." }];
export const K2_PRESCHOOL: ConceptCard[] = [...[{ axis: "읽기·말하기", label: "픽션 원서 토론", caption: "Fiction Discussion", desc: "그림책과 원서 속 인물의 생각과 마음을 짚어 영어로 말합니다." }, { axis: "읽기", label: "근거 찾기", caption: "Non-fiction", desc: '정보를 다루는 글에서 "왜?"의 답이 되는 근거를 짚습니다.' }, { axis: "구조화", label: "브레인스토밍", caption: "Brainstorming", desc: "쓰기 전에 생각을 말로 꺼내고 차례로 엮습니다." }], K2_COMMON[3]];

/** K3 무편집 원고 글 상자 두 줄 */
export const K3 = ["수업 안에서 아이가 스스로 잡은 흐름과 생각으로 글을 씁니다.", "그 글은 다듬지 않은, 아이의 문장 그대로 남습니다."];

/** K4 커리큘럼 세 칸 + 칸 위 표시(지금 · 다음 · 그다음) */
export const K4 = [{ stage: "미취학", name: "기본 문해력", desc: '원서로 말하고 근거로 "왜?"에 답합니다' }, { stage: "초1 무렵", name: "근거 리딩 · 발화", desc: "근거로 읽고 자기 말로 답합니다" }, { stage: "초2부터", name: "논서술형 라이팅", desc: "글 종류를 넓혀 생각을 엮어 씁니다" }];
export const K4_MARKS = ["지금", "다음", "그다음"];

/** K6 1:1 트라이얼 수업 한 줄(미취학 관문) */
export const K6 = "아이와 픽션 원서로 토론하고, 브레인스토밍을 거쳐 자기 문장으로 쓰는 1:1 관찰 수업입니다. 이어서 학부모님과 수업에서 본 것을 나누고, 원장이 학습 로드맵을 세웁니다.";
/** K7 리딩·라이팅 판독 한 줄(초등 칸 전용) */
export const K7 = "아이의 리딩과 라이팅을 1:1로 읽고, 리포트와 컨설팅으로 돌려드립니다.";

export type StepCard = { step: string; tag: string; title: string; body: string; chips: string[] };
/** K10 수업 STEP 03·04(두 갈래 같은 글 · STEP 04 칩만 갈래별) */
export const K10_STEP03: StepCard = { step: "Step 03", tag: "Brainstorm", title: "꺼내고 엮습니다", body: "쓰기 전에 생각을 말로 꺼내고, 쓸 것을 고르고, 차례로 엮습니다.", chips: ["Brainstorming"] };
export const K10_STEP04 = { step: "Step 04", tag: "Write", title: "글 종류에 맞게 씁니다", body: "엮은 생각을 글 종류에 맞게 자기 문장으로 옮깁니다. 그래머와 보카는 아이가 쓴 글을 다시 읽으며 함께 익힙니다." };
export const K10_CHIPS_PRESCHOOL = ["Writing", "Grammar", "Vocabulary"];
export const K10_CHIPS_ELEMENTARY = ["Creative Writing", "Opinion Writing", "Informative Writing", "Literary Essay"];

/** K11 교재 문장(짧은 판) · K11-긴 · K11b(초등 전용) */
export const K11 = "PLS영재교육은 근거를 찾고 추론하는 훈련을 위해, 미국 공통 핵심 성취기준(CCSS)과 IB 초등 과정(PYP)을 바탕으로 직접 설계한 추론형 리딩 교재로 수업합니다.";
export const K11_LONG = "PLS영재교육의 리딩 교재는 미국 공통 핵심 성취기준(CCSS)과 IB 초등 과정(PYP)을 바탕으로 직접 설계한 추론형 리딩 교재입니다. CCSS 읽기 기준의 첫 항목은 글이 말하는 것을 정확히 읽고, 그로부터 논리적으로 추론하며, 그 결론을 글의 근거로 뒷받침하는 힘입니다. 우리 교재는 지문마다 이 힘을 훈련하도록, 답의 근거를 글에서 찾고 적혀 있지 않은 것을 추론하는 문항으로 짜여 있습니다.";
export const K11B = "상위 초등 어학원 레벨테스트에서 아이들을 가르는 것은, 적혀 있지 않은 것을 묻는 고난도 추론형 문항입니다. 그 문항은 갈수록 늘고 있습니다. 이 난이도에서 추론을 꾸준히 훈련하도록 짜인 교재는 시중에서 찾기 어렵습니다. 그래서 PLS영재교육은 교재를 직접 만듭니다.";

/** K12 쓰는 답의 순서 · K13 고르는 답에서 쓰는 답으로 · K14 빨간 표시 */
export const K12 = "쓰는 답은 읽고, 말로 꺼내고, 문장으로 옮기는 순서에서 나옵니다.";
export const K13 = "학교와 초등 어학원의 영어는 고르는 답에서 쓰는 답으로 옮겨 가고 있습니다.";
export const K14 = "연필 글씨는 아이가 쓴 그대로입니다. 빨간 글씨는 수업에서 아이와 함께 다시 읽으며 적은 자리입니다.";

/** K15 진학 사실(초등 칸 전용 · 초등 E8 한 곳) */
export const K15_HEAD = "재원생 진학";
export const K15_BODY = "인사이트프렙에는 응시생 전원이 진학했습니다. 에디센과 렉스킴에도 재원생이 진학했습니다. IN 프리클래스를 들은 재원생은 전원 IN 정규반으로 진학했습니다. 같은 수업의 아이들이 서로 다른 시험을 지났습니다.";
export const K15_CARDS = [{ tag: "Enrolled", big: "전원", label: "인사이트프렙 응시생 전원 진학" }, { tag: "Enrolled", big: "에디센", label: "에디센(EDISEN) 진학" }, { tag: "Enrolled", big: "렉스킴", label: "렉스킴(Lex Kim) 진학" }, { tag: "Enrolled", big: "전원", label: "IN 프리클래스 전원, IN 정규반 진학" }];

/** K16 기준 글로 맞춘 잣대(서술형 쪽 전용 · W1 본문 둘째 줄 · W-메타 description 둘째 문장) */
export const K16 = "채점 기준과 눈금은 학년마다 미국 학생들이 실제로 쓴 기준 글로 맞추고 확인해 두었습니다.";
