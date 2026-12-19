"use client";

// 교육과정 탭 줄(원고 §1-2b · 홈페이지 리뉴얼 R1) — 미취학·초등 두 주소 사이 링크. 칸 글·행선지 = lib/site-nav.ts.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PROGRAM_TABS, PROGRAM_TABS_LABEL } from "@/lib/site-nav";

export default function ProgramTabs() {
  const pathname = usePathname();

  return (
    <div className="sticky top-[60px] z-40 mt-[60px] border-b border-[var(--border-hairline)] bg-white md:top-[52px] md:mt-[52px]">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-2.5 md:px-8 md:py-3 lg:px-12">
        <span className="hidden text-[12px] font-semibold uppercase tracking-[0.18em] text-[var(--text-steel)] md:inline">
          {PROGRAM_TABS_LABEL}
        </span>
        <nav className="grid flex-1 grid-cols-2 gap-2 md:flex md:flex-none md:gap-2.5">
          {PROGRAM_TABS.map((t) => {
            const on = pathname.startsWith(t.match);
            return (
              <Link
                key={t.href}
                href={t.href}
                aria-current={on ? "page" : undefined}
                className={`flex flex-col items-center rounded-full px-5 py-2 text-center transition-colors duration-300 md:items-start md:text-left ${
                  on
                    ? "bg-[var(--primary-navy)] text-white"
                    : "bg-[var(--bg-surface-soft)] text-[var(--text-charcoal)] hover:text-[var(--primary-navy)]"
                }`}
              >
                <span className="text-[14px] font-semibold leading-tight md:text-[15px]">{t.title}</span>
                <span className={`text-[11px] leading-tight ${on ? "text-white/70" : "text-[var(--text-steel)]"}`}>{t.who}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
