// 강사 맛보기 꼴(키커 · h2 · 부제 · 사진 줄: 사진 · 이름 · 직함 · «학력» + 대표 학력 줄마다 한 줄) — 자료는 lib/faculty.ts(K5) 한 곳(홈페이지 리뉴얼 R1).
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EDUCATION_LABEL, repEducation, type Faculty } from "@/lib/faculty";

export function FacultyPhoto({ p, cls }: { p: Faculty; cls: string }) {
  return p.photo ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={p.photo} alt={p.name} className={`${cls} object-cover object-top bg-[var(--bg-surface-soft)]`} />
  ) : (
    <span
      aria-hidden
      className={`${cls} flex items-center justify-center bg-[var(--bg-surface-soft)] text-[var(--primary-navy)]/40 font-semibold`}
      style={{ fontSize: "28px" }}
    >
      {p.name[0]}
    </span>
  );
}

function RepEducation({ p }: { p: Faculty }) {
  return (
    <>
      <p className="mt-3 mb-1 flex items-center text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text-steel)]">
        <span aria-hidden className="mr-2 inline-block h-px w-5" style={{ background: "var(--accent-gold)" }} />
        {EDUCATION_LABEL}
      </p>
      {repEducation(p).map((line, i) => (
        <p key={line} className={`${i > 0 ? "mt-1 " : ""}mb-0 text-[13.5px] leading-[1.55] text-[var(--text-charcoal)]`} style={{ wordBreak: "keep-all" }}>
          {line}
        </p>
      ))}
    </>
  );
}

export default function FacultySection({
  kicker,
  title,
  sub,
  lead,
  people,
  link,
}: {
  kicker: string;
  title: [string, string];
  sub?: string;
  /** 큰 칸으로 먼저 보일 사람(미취학 P7 = 원장). */
  lead?: Faculty;
  people: Faculty[];
  link: { label: string; href: string };
}) {
  return (
    <section className="py-16 md:py-24 lg:py-[100px]" style={{ backgroundColor: "var(--bg-canvas)" }}>
      <div className="container mx-auto max-w-6xl px-6 md:px-8 lg:px-12">
        <div className="mx-auto mb-10 max-w-3xl text-center md:mb-12">
          <span className="section-kicker mb-5">{kicker}</span>
          <h2 className="mb-5 text-[26px] font-semibold leading-[1.3] tracking-[-0.02em] text-[var(--text-ink)] md:text-[40px]" style={{ wordBreak: "keep-all" }}>
            {title[0]}
            <br />
            <span className="highlight highlight-light">{title[1]}</span>
          </h2>
          {sub && (
            <p className="mb-0 text-base leading-relaxed text-[var(--text-slate)] md:text-lg" style={{ wordBreak: "keep-all" }}>
              {sub}
            </p>
          )}
        </div>

        {lead && (
          <div className="mb-8 grid items-center gap-6 border-y border-[var(--border-hairline)] py-9 md:grid-cols-[150px_1fr] md:gap-10">
            <FacultyPhoto p={lead} cls="h-24 w-24 rounded-full md:h-32 md:w-32" />
            <div>
              <h3 className="mb-1 text-[28px] font-semibold tracking-[-0.01em] text-[var(--primary-navy)] md:text-[34px]">{lead.name}</h3>
              <p className="mb-0 text-[14px] font-medium text-[var(--text-slate)] md:text-[15px]">{lead.role}</p>
              <RepEducation p={lead} />
            </div>
          </div>
        )}

        <div className={`grid gap-x-6 gap-y-9 sm:grid-cols-2 ${people.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-5"}`}>
          {people.map((p) => (
            <div key={p.name} className="flex flex-col items-center text-center">
              <FacultyPhoto p={p} cls="mb-4 h-24 w-24 rounded-full md:h-28 md:w-28" />
              <h3 className="mb-1 text-[20px] font-semibold text-[var(--primary-navy)]">{p.name}</h3>
              <p className="mb-0 text-[13px] font-medium text-[var(--text-slate)]" style={{ wordBreak: "keep-all" }}>
                {p.role}
              </p>
              <RepEducation p={p} />
            </div>
          ))}
        </div>

        <p className="mt-12 mb-0 text-center">
          <Link
            href={link.href}
            className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[var(--primary-navy)] underline decoration-[var(--accent-gold)] decoration-2 underline-offset-[6px]"
          >
            {link.label}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </p>
      </div>
    </section>
  );
}
