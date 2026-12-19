// 사이트 정보 한 곳(원고 §6 K9 · 홈페이지 리뉴얼 R1) — 바닥글 · 첫 화면 · 미취학 등록 줄 · 위치 쪽이 부른다.
// 예외: 결제 안내 사업자 정보(법정 원문) · /research(손대지 않는 쪽) · layout JSON-LD 주소 구조 칸.

export const PHONE_LABEL = "상담문의";
export const PHONE = "02-3463-0010";
export const PHONE_TEL = "tel:0234630010";
export const EMAIL_LABEL = "이메일";
export const EMAIL = "support@plsprep.com";

export const ADDRESS = "서울특별시 강남구 논현로10길 16 영재센터빌딩 4층";

/** 교육지원청 등록 줄(짧은 판 = 히어로 · 긴 판 = 바닥글). */
export const REGISTRATION = "서울특별시강남서초교육지원청 등록 제 15022호";
export const REGISTRATION_FULL = `${REGISTRATION} 피엘에스(PLS)영재교육학원`;

export const TAGLINE = "Education for Gifted and Talented Children";

/** 저작권 줄 — 연도는 그해 값으로 계산(글로 고정하지 않음). */
export function copyrightLine(year: number = new Date().getFullYear()): string {
  return `${TAGLINE} © ${year} PLS영재교육. All rights reserved.`;
}

export const KAKAO_URL = "http://pf.kakao.com/_xdIwEn";
