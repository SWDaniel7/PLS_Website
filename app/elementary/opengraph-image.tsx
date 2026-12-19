// 초등 쪽 OG 이미지 (1200×630 · 원고 v6 · 홈페이지 리뉴얼 R1).
import { OG_SIZE, makeOgResponse } from '@/lib/og-image'

export const runtime = 'nodejs'
export const size = OG_SIZE
export const contentType = 'image/png'
export const alt = 'PLS영재교육 초등 과정'

export default function Image() {
  return makeOgResponse('초등 과정', '통합형 영어 논서술형 문해력 수업')
}
