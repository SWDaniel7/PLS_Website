import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import { absoluteUrl } from "@/lib/site-url";
import Footer from "@/components/Footer";
import { CAREER_LABEL, EDUCATION_LABEL, FACULTY, type Faculty } from "@/lib/faculty";

// 강사소개(원고 v6 §5-2 · 홈페이지 리뉴얼 R1) — 경력 · 학력 · 소개 글 = lib/faculty.ts 한 곳.
const TITLE = "강사소개 | PLS영재교육";
const DESC = "PLS영재교육 강사소개입니다. 원서와 라이팅을 가르치고, 수업과 교재를 함께 만드는 사람들의 이력을 소개합니다.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  keywords: ["PLS영재교육", "피엘에스영재교육", "강사소개"],
  openGraph: { title: TITLE, description: DESC },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
  alternates: {
    canonical: "/about/faculty",
  },
};

function ListBlock({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="mt-8 first:mt-0">
      <h3 className="mb-4 border-b border-[var(--border-hairline)] pb-2 text-[13px] font-semibold tracking-[0.06em] text-[var(--text-steel)] uppercase">
        {label}
      </h3>
      <div className="space-y-2.5">
        {items.map((item) => (
          <p key={item} className="mb-0 text-[14px] leading-relaxed text-[var(--text-charcoal)]" style={{ wordBreak: "keep-all" }}>
            {item}
          </p>
        ))}
      </div>
    </div>
  );
}

function ProfileSection({ profile }: { profile: Faculty }) {
  return (
    <section
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-6 py-14 md:px-8 md:py-20 lg:px-12 lg:py-24"
      style={{ overflowAnchor: "none" }}
    >
      <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[35%_65%] lg:gap-20">
        <aside className="max-[968px]:static lg:sticky lg:top-[120px] lg:self-start">
          <div className="mb-8 overflow-hidden rounded-2xl ring-1 ring-[var(--border-hairline)]">
            {profile.photo ? (
              <Image
                src={profile.photo}
                alt={profile.name}
                width={900}
                height={1125}
                className="h-auto w-full grayscale"
                priority={profile.name === "Daniel"}
              />
            ) : (
              <div
                aria-hidden
                className="flex aspect-[4/5] w-full items-center justify-center font-semibold text-[var(--primary-navy)]/40"
                style={{
                  fontSize: "96px",
                  background:
                    "radial-gradient(ellipse 85% 70% at 50% 28%, rgba(212,180,131,0.22) 0%, var(--accent-sand) 42%, #D8CFC0 100%)",
                }}
              >
                {profile.name[0]}
              </div>
            )}
          </div>

          <h2 className="mb-1 text-[34px] font-semibold tracking-[-0.02em] text-[var(--text-ink)]">{profile.name}</h2>
          <p className="mb-8 text-[16px] font-medium text-[var(--text-slate)]">{profile.role}</p>

          <ListBlock label={CAREER_LABEL} items={profile.career} />
          <ListBlock label={EDUCATION_LABEL} items={profile.education} />
        </aside>

        <article className="relative overflow-hidden pt-2 md:pt-4">
          <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
            <div className="absolute top-1/2 left-1/2 h-[68%] w-[88%] -translate-x-1/2 -translate-y-1/2 opacity-[0.045]">
              <Image src="/images/faculty-bg-logo.png" alt="" fill className="object-contain" />
            </div>
          </div>
          <p className="relative mb-8 text-[20px] font-semibold leading-[1.7] tracking-[-0.01em] text-[var(--primary-navy)]">
            {profile.lead}
          </p>
          {profile.story.map((paragraph) => (
            <p key={paragraph} className="relative mb-8 text-[17px] leading-[1.7] text-[var(--text-charcoal)]" style={{ wordBreak: "keep-all" }}>
              {paragraph}
            </p>
          ))}
        </article>
      </div>
    </section>
  );
}

export default function FacultyPage() {
  const facultySchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: TITLE,
        description: DESC,
        url: absoluteUrl("/about/faculty"),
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
            name: "강사소개",
            item: absoluteUrl("/about/faculty"),
          },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[var(--bg-canvas)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(facultySchema) }}
      />
      <Header />

      <section className="relative overflow-hidden pt-32 md:pt-36">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/faculty-title-bg.png"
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
              {"PLS영재교육"}
            </p>
            <h1
              className="mx-auto max-w-4xl text-[44px] font-semibold leading-[1.15] tracking-[-0.03em] text-[var(--primary-navy)] md:text-[72px]"
              style={{ wordBreak: "keep-all" }}
            >
              {"강사소개"}
            </h1>
          </div>
        </div>
      </section>

      {FACULTY.map((profile) => (
        <ProfileSection key={profile.name} profile={profile} />
      ))}

      <Footer />
    </main>
  );
}
