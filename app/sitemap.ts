// 사이트 주요 페이지 URL을 검색엔진에 제공하는 사이트맵(원고 §1-7 · 홈페이지 리뉴얼 R1).
import type { MetadataRoute } from "next";
import { getIndexingSiteUrl } from "@/lib/site-url";
import { NOTICE_ENABLED } from "@/lib/site-nav";

const PAGES: { path: string; changeFrequency: "daily" | "weekly" | "monthly"; priority: number }[] = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/preschool", changeFrequency: "monthly", priority: 0.9 },
  { path: "/elementary", changeFrequency: "monthly", priority: 0.9 },
  { path: "/elementary/writing", changeFrequency: "monthly", priority: 0.8 },
  { path: "/about/intro", changeFrequency: "monthly", priority: 0.8 },
  { path: "/about/faculty", changeFrequency: "monthly", priority: 0.8 },
  { path: "/about/location", changeFrequency: "monthly", priority: 0.7 },
  ...(NOTICE_ENABLED ? [{ path: "/notice", changeFrequency: "daily" as const, priority: 0.8 }] : []),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getIndexingSiteUrl();
  const now = new Date();
  return PAGES.map((p) => ({
    url: `${base}${p.path}`,
    lastModified: now,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));
}
