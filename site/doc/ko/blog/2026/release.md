---
title: WebC SSG 및 제로 정규식 Markdown 엔진 출시
date: 2026-12-06T12:00:00Z
---

# WebC SSG 및 제로 정규식 Markdown 엔진 출시

오늘 저희는 `@webc.site/site` 정적 사이트 그룹 엔진과 자체 개발한 제로 정규식 상태 머신 Markdown / MathML 렌더링 파이프라인을 정식 도입합니다.

## 이번 아키텍처 업그레이드

- 선언적 `site.nt` 설정으로 다국어 정적 HTML 빌드, 언어 전환 스텁 페이지(`< 1.5KB`) 및 Sitemap / RSS 출력을 구동합니다
- 순수 문자 상태 머신이 CommonMark, GFM 표, 할 일 목록, GitHub Alert 및 `$...$` / `$$...$$` 수식 감지를 파싱합니다
- RealFavicon 전체 아이콘 세트를 자동 생성하고(`.favicon.hash` 캐시로 중복 래스터화 생략) `history.csv` 기반의 다국어 채널별 RSS 구독을 제공합니다
- 반응형 상단 내비게이션 컴포넌트 `ui/Side`와 `ui/NavMenu`는 SEO 직접 출력 링크와 모바일 제스처 드로어 상호작용을 함께 지원합니다
