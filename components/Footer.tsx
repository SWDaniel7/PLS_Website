"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ADDRESS,
  EMAIL,
  EMAIL_LABEL,
  KAKAO_URL,
  PHONE,
  PHONE_LABEL,
  PHONE_TEL,
  REGISTRATION_FULL,
  copyrightLine,
} from "@/lib/site-info";

// 링크 줄(원고 §1-5 · 블로그·인스타는 원장 확인 #14 답 전까지 뺌).
const linkItems = [
  { label: "공식카카오채널", href: KAKAO_URL },
  { label: "오시는 길", href: "/about/location" },
];

export default function Footer() {
  const pathname = usePathname();
  const isSubPage = pathname !== "/";
  const isExternalLink = (href: string) =>
    href.startsWith("http://") || href.startsWith("https://");

  return (
    <footer
      id="site-footer"
      style={{
        backgroundColor: isSubPage
          ? "var(--primary-navy-dark)"
          : "var(--bg-canvas)",
      }}
    >
      <div
        className="h-px w-full opacity-60"
        style={{
          background:
            isSubPage
              ? "linear-gradient(90deg, transparent, rgba(212,180,131,0.8), transparent)"
              : "linear-gradient(90deg, transparent, var(--accent-gold), transparent)",
        }}
      />

      <div
        className="border-t py-12 md:py-14"
        style={{ borderColor: "var(--border-hairline)" }}
      >
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="space-y-6 text-center">
            <Link
              href="/"
              className="inline-flex items-center transition-opacity duration-300 hover:opacity-80"
            >
              <Image
                src={
                  isSubPage
                    ? "/images/pls-logo-footer-invert.png"
                    : "/images/pls-logo.png"
                }
                alt="PLS영재교육 - Phillips Academy of Little Scholars"
                width={240}
                height={60}
                className="h-12 w-auto md:h-14"
              />
            </Link>

            <nav className="grid grid-cols-2 gap-x-4 gap-y-2 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-6 sm:gap-y-3">
              {linkItems.map((link) =>
                isExternalLink(link.href) ? (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`text-sm font-medium transition-colors duration-300 hover:text-[var(--accent-gold)] ${
                      isSubPage ? "text-white/85" : "text-[var(--text-charcoal)]"
                    }`}
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={`text-sm font-medium transition-colors duration-300 hover:text-[var(--accent-gold)] ${
                      isSubPage ? "text-white/85" : "text-[var(--text-charcoal)]"
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              )}
            </nav>

            <p
              className={`mb-0 flex items-center justify-center gap-x-2 whitespace-nowrap text-[12px] ${
                isSubPage ? "text-white/70" : "text-[var(--text-slate)]"
              }`}
            >
              <span>
                {PHONE_LABEL}{" "}
                <a
                  href={PHONE_TEL}
                  className={`font-medium transition-colors duration-300 hover:text-[var(--accent-gold)] ${
                    isSubPage ? "text-white" : "text-[var(--text-charcoal)]"
                  }`}
                >
                  {PHONE}
                </a>
              </span>
              <span
                aria-hidden
                className="text-[var(--border-hairline)]"
                style={{ color: "var(--text-steel)" }}
              >
                ·
              </span>
              <span>
                {EMAIL_LABEL}{" "}
                <a
                  href={`mailto:${EMAIL}`}
                  className={`font-medium transition-colors duration-300 hover:text-[var(--accent-gold)] ${
                    isSubPage ? "text-white" : "text-[var(--text-charcoal)]"
                  }`}
                >
                  {EMAIL}
                </a>
              </span>
            </p>

            <p
              className={`mb-0 text-[12px] leading-relaxed ${
                isSubPage ? "text-white/55" : "text-[var(--text-steel)]"
              }`}
            >
              <span className="block">{ADDRESS}</span>
              <span className="block">{REGISTRATION_FULL}</span>
            </p>

            <p
              className={`mb-0 pt-1 text-[12px] leading-relaxed ${
                isSubPage ? "text-white/55" : "text-[var(--text-steel)]"
              }`}
            >
              {copyrightLine()}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
