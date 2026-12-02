// 트라이얼 신청서 주소(대시보드 안 신청서) — 홈페이지 신청 버튼이 쓰는 한 곳(트라이얼신청서 HP1 · 원장 2026-12-02).
// 짝: 호스트 = 대시보드 lib/trialApply/host.ts 의 TRIAL_APPLY_HOST · 꼬리표(?from=) 키 = 대시보드 lib/trialApply/channel.ts 꼬리표 표의 home · renewal — 저쪽 글자를 바꾸면 여기도 같이.
// 신청서가 출생연도로 미취학(1:1 트라이얼 수업)·초등(1:1 판독)을 스스로 나누므로 버튼마다 주소를 나누지 않는다.
const TRIAL_APPLY_ORIGIN = "https://trial.plsprep.com";

/** 홈페이지 안 신청 버튼(첫 화면 신청 상자 · 머리 메뉴·알림띠 · 떠 있는 단추 · 옛 첫 화면 단추). */
export const TRIAL_APPLY_URL_HOME = `${TRIAL_APPLY_ORIGIN}/?from=home`;

/** 리뉴얼 안내 화면(proxy.ts 503) 두 단추. */
export const TRIAL_APPLY_URL_RENEWAL = `${TRIAL_APPLY_ORIGIN}/?from=renewal`;
