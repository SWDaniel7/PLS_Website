// 첫 화면 OG 이미지 (1200×630 · 원고 v6 · 홈페이지 리뉴얼 R1).
import { OG_SIZE, makeOgResponse } from '@/lib/og-image'
import { K1_SIGN } from '@/lib/copy'

export const runtime = 'nodejs'
export const size = OG_SIZE
export const contentType = 'image/png'
export const alt = 'PLS영재교육'

export default function Image() {
  return makeOgResponse('PLS영재교육', K1_SIGN)
}
