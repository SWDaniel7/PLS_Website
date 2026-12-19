// 머리 메뉴 · 교육과정 탭 · 쪽별 신청 단추 · 떠 있는 단추 · 공지 켜짐 값 — 한 곳(원고 §1-1·§1-2·§1-2b·§1-4 · 홈페이지 리뉴얼 R1).
// Header · ProgramTabs · FloatingConsultCTA · sitemap · notice 쪽이 이 파일만 부른다.
import type { CtaKey } from "@/lib/trial-apply-url";

/** 공지사항 켜짐 값. 쪽 열림 · 메뉴 노출 · sitemap 포함이 이 값 하나를 함께 따른다(원장 확인 #13 뒤 차수에서 켬). */
export const NOTICE_ENABLED = false;

export type NavItem = {
  label: string;
  href: string;
  external?: boolean;
  submenus: { label: string; href: string }[];
};

const NOTICE_ITEM = { label: "공지사항", href: "/notice" };

export const NAV_ITEMS: NavItem[] = [
  {
    label: "PLS영재교육",
    href: "/about/intro",
    submenus: [
      { label: "기관소개", href: "/about/intro" },
      { label: "강사소개", href: "/about/faculty" },
      ...(NOTICE_ENABLED ? [NOTICE_ITEM] : []),
      { label: "위치&주차", href: "/about/location" },
    ],
  },
  { label: "교육과정", href: "/preschool", submenus: [] },
  {
    label: "칼럼",
    href: "https://blog.naver.com/PostList.naver?blogId=ym_career&from=postList&categoryNo=16",
    external: true,
    submenus: [],
  },
];

/** 교육과정 탭 줄(원고 §1-2b). 켜진 칸 = 지금 주소가 match 로 시작하는 칸. */
export const PROGRAM_TABS_LABEL = "교육과정";
export const PROGRAM_TABS = [
  { title: "미취학 과정", who: "영유 재원", href: "/preschool", match: "/preschool" },
  { title: "초등 과정", who: "초등", href: "/elementary", match: "/elementary" },
];

/** 쪽 → 신청 단추 키(원고 §1-1 «머리 단추·떠 있는 단추» 칸). 표에 없는 쪽 = 머리 단추 없음. */
export function ctaKeyFor(pathname: string): CtaKey | null {
  if (pathname === "/preschool") return "preschool";
  if (pathname === "/elementary" || pathname.startsWith("/elementary/")) return "elementary";
  if (pathname === "/" || pathname.startsWith("/about/")) return "common";
  return null;
}

/** 떠 있는 단추가 뜨는 쪽(원고 §1-4 · `/` · `/notice` · `/payment-info` · `/research` 는 뜨지 않음). */
export function showsFloatingCta(pathname: string): boolean {
  return pathname !== "/" && ctaKeyFor(pathname) !== null;
}
