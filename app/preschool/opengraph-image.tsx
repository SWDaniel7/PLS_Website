// 미취학 쪽 OG 이미지 (1200×630 · 원고 v6 · 홈페이지 리뉴얼 R1).
import { OG_SIZE, makeOgResponse } from '@/lib/og-image'
import { metadata } from './page'

export const runtime = 'nodejs'
export const size = OG_SIZE
export const contentType = 'image/png'
export const alt = 'PLS영재교육 미취학 수업'

export default function Image() {
  return makeOgResponse('미취학 수업', `${String(metadata.description).split('. ')[0]}.`)
}
