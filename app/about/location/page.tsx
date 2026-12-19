import type { Metadata } from "next";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import Header from "@/components/Header";
import { absoluteUrl } from "@/lib/site-url";
import Footer from "@/components/Footer";
import NaverMapPanel from "@/components/NaverMapPanel";
import { ADDRESS } from "@/lib/site-info";

// 위치&주차(원고 v5 §5-3 · 홈페이지 리뉴얼 R1) — 주소는 lib/site-info.ts(K9).
const TITLE = "찾아오는 길 | 위치 · 주차 안내 | PLS영재교육";
const DESC = "PLS영재교육 찾아오는 길 안내입니다. 서울 강남구 논현로 영재센터빌딩 4층 위치와 주차 정보를 확인하세요.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  keywords: [
    "PLS영재교육",
    "피엘에스영재교육",
    "찾아오는길",
    "위치",
    "주차",
    "강남구",
    "논현로",
    "영재센터빌딩",
  ],
  openGraph: { title: TITLE, description: DESC },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
  alternates: {
    canonical: "/about/location",
  },
};

export const dynamic = "force-dynamic";

export default function LocationPage() {
  const naverMapClientId =
    process.env.NEXT_PUBLIC_NAVER_MAP_CLIENT_ID?.trim() ?? "";

  const locationSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: TITLE,
        description: DESC,
        url: absoluteUrl("/about/location"),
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
            name: "찾아오는길",
            item: absoluteUrl("/about/location"),
          },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[var(--bg-canvas)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(locationSchema) }}
      />
      <Header />

      <section className="relative overflow-hidden pt-32 md:pt-36">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/location-title-bg.png"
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
              PLS영재교육
            </p>
            <h1
              className="mx-auto max-w-4xl text-[44px] font-semibold leading-[1.15] tracking-[-0.03em] text-[var(--primary-navy)] md:text-[72px]"
              style={{ wordBreak: "keep-all" }}
            >
              위치 & 주차
            </h1>
          </div>
        </div>
      </section>

      <section
        className="pt-6 px-6 pb-24 md:pt-10 md:px-8 md:pb-28 lg:pb-32"
        style={{ backgroundColor: "var(--bg-canvas)" }}
      >
        <div className="mx-auto grid max-w-[1200px] grid-cols-[4fr_6fr] gap-12 items-stretch max-[968px]:grid-cols-1">
          <div className="flex flex-col gap-8">
            <div>
              <h3 className="mb-3 text-[14px] font-semibold tracking-[0.05em] text-[var(--text-steel)] uppercase">
                Address
              </h3>
              <p
                className="text-[19px] font-semibold leading-[1.5] text-[var(--text-ink)]"
                style={{ wordBreak: "keep-all" }}
              >
                {ADDRESS}
                <br />
                <span className="text-[15px] font-normal text-[var(--text-slate)]">
                  (강남부동산 좌측 입구)
                </span>
              </p>
            </div>

            <div
              className="rounded-r-xl rounded-l-none p-6"
              style={{
                backgroundColor: "var(--bg-surface-soft)",
                borderLeft: "3px solid var(--accent-gold)",
              }}
            >
              <h3 className="mb-2 text-[14px] font-semibold tracking-[0.05em] text-[var(--text-steel)] uppercase">
                Parking Information
              </h3>
              <p className="mb-2 text-[15px] leading-[1.6] text-[var(--text-charcoal)]">
                <strong>영재센터빌딩은 주차 불가 합니다.</strong>
              </p>
              <p className="mb-0 text-[15px] leading-[1.6] text-[var(--text-charcoal)]">
                국악고 옆{" "}
                <span className="font-semibold text-[var(--primary-navy)]">
                  포이초교공영주차장
                </span>
                (도보 2분 거리)을 이용해 주세요.
              </p>
            </div>

            <div
              className="overflow-hidden rounded-2xl"
              style={{ boxShadow: "0 4px 20px rgba(18, 44, 81, 0.06)" }}
            >
              <Image
                src="/images/location-building.png"
                alt="영재센터빌딩 전경"
                width={800}
                height={800}
                className="h-auto w-full object-cover"
              />
            </div>
            <p className="mt-[-18px] text-[13px] text-[var(--text-steel)]">
              영재센터빌딩 전경
            </p>
          </div>

          <div className="flex h-full flex-col gap-3 max-[968px]:h-auto">
            <div
              className="w-full flex-1 overflow-hidden rounded-3xl max-[968px]:min-h-[420px]"
              style={{
                boxShadow: "0 8px 32px rgba(18, 44, 81, 0.08)",
                backgroundColor: "var(--bg-surface-soft)",
              }}
            >
              <div className="h-full w-full min-h-0">
                <NaverMapPanel mapClientId={naverMapClientId} />
              </div>
            </div>
            <a
              href="https://map.naver.com/p/entry/place/2044921658"
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-white px-4 py-2 text-[13px] font-medium text-[var(--primary-navy)] shadow-sm transition-colors hover:border-[var(--primary-navy)]/25 hover:bg-[var(--bg-surface-soft)]"
            >
              <ExternalLink className="h-3.5 w-3.5 shrink-0" />
              네이버 지도에서 열기
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
