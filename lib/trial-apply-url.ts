// 트라이얼 신청서 주소(대시보드 안 신청서) — 홈페이지 신청 버튼이 쓰는 한 곳(트라이얼신청서 HP1 · 원장 2026-12-02).
// 짝: 호스트 = 대시보드 lib/trialApply/host.ts 의 TRIAL_APPLY_HOST · 꼬리표(?from=) 키 = 대시보드 lib/trialApply/channel.ts 꼬리표 표의 home — 저쪽 글자를 바꾸면 여기도 같이.
// 신청서가 출생연도로 미취학(1:1 트라이얼 수업)·초등(1:1 판독)을 스스로 나누므로 버튼마다 주소를 나누지 않는다.
const TRIAL_APPLY_ORIGIN = "https://trial.plsprep.com";

/** 홈페이지 안 신청 버튼(머리 단추 · 떠 있는 단추 · 쪽 끝 단추 · 첫 화면 신청 띠). */
export const TRIAL_APPLY_URL_HOME = `${TRIAL_APPLY_ORIGIN}/?from=home`;

/** 신청 단추 표(원고 §6 K8 · 홈페이지 리뉴얼 R1). 꼬리표는 대시보드 키가 들어오기 전이라 모두 home 하나. */
export type CtaKey = "preschool" | "elementary" | "common";

export const CTA: Record<CtaKey, { label: string; href: string; external: boolean }> = {
  preschool: { label: "1:1 트라이얼 수업 신청", href: TRIAL_APPLY_URL_HOME, external: true },
  elementary: { label: "리딩·라이팅 판독 신청", href: TRIAL_APPLY_URL_HOME, external: true },
  common: { label: "신청 안내", href: "/#apply", external: false },
};
