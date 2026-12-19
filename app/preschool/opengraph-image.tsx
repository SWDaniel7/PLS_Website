// 미취학 쪽 OG 이미지 (1200×630 · 원고 v6 · 홈페이지 리뉴얼 R1).
import { OG_SIZE, makeOgResponse } from '@/lib/og-image'

export const runtime = 'nodejs'
export const size = OG_SIZE
export const contentType = 'image/png'
export const alt = 'PLS영재교육 미취학 수업'

export default function Image() {
  return makeOgResponse('미취학 수업', '원서를 읽고 "왜?"에 영어로 답하며 자기 문장으로 쓰는 바탕을 닦는 PLS영재교육 미취학 수업입니다.')
}
