// 공지사항 쪽 OG 이미지 (1200×630 · 원고 v6 · 홈페이지 리뉴얼 R1).
import { OG_SIZE, makeOgResponse } from '@/lib/og-image'

export const runtime = 'nodejs'
export const size = OG_SIZE
export const contentType = 'image/png'
export const alt = 'PLS영재교육 공지사항'

export default function Image() {
  return makeOgResponse('공지사항', 'PLS영재교육 소식')
}
