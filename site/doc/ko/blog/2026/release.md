---
title: WebC SSG 및 무정규식 Markdown 엔진 공개
date: 2026-12-06T12:00:00Z
---

# WebC SSG 및 무정규식 Markdown 엔진 공개

오늘 `@webc.site/site` 정적 사이트 클러스터 엔진 및 자체 개발 무정규식 상태 머신 기반 Markdown / MathML 렌더링 파이프라인을 공식 도입합니다.

## 이번 아키텍처 업그레이드

- 선언적 `site.nt` 구성 기반 다국어 정적 HTML 빌드, 언어 전환 스텁 페이지(`` < 1.5KB``) 및 Sitemap / RSS 출력
- 순수 문자 상태 머신 기반 CommonMark, GFM 테이블, 작업 목록, GitHub Alert 및 `$...$` / `$$...$$` 수식 감지
- RealFavicon 전체 아이콘 세트 자동 생성(`.favicon.hash` 캐시로 중복 라스터화 스킵) 및 `history.csv` 기반 다국어 채널별 RSS 구독
- 반응형 상단 내비게이션 컴포넌트 `ui/Side` 및 `ui/NavMenu`, SEO 직접 링크와 모바일 제스처 드로어 인터랙션 동시 지원
