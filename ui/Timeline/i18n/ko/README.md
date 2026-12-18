# 연도별 그룹 날짜 카드 타임라인 네비게이션

블로그 게시물 목록 및 버전 로그용 연도별 그룹화 날짜 카드 목록입니다. 데스크톱에서는 스틱 사이드바 형식을 사용하고, 좁은 화면(`<= 860px`)에서는 페이지 너비에 맞는 일반 목록으로 대체됩니다. CSR 렌더링과 SSG 정적 하이드레이션을 지원합니다.

## 사용 예시

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  '블로그',
  [['2026', [['엔진 출시', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// 점진적 하이드레이션 정적 DOM(태그 드롭다운 필터 마운트)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## 파라미터 및 내보내기

- 기본 내보내기 `Timeline(dom, title, group_li, onPick, extraRender)`：`{ setGroups, setActive, setTitle, unmount }`를 반환
- 명명 내보내기 `timelineHydrate(root)`：SSR로 직접 출력된 `.TagFilter` 드롭다운을 `ui/TagFilter`로 하이드레이션하여, 카드의 `data-tag`에 따라 일치하지 않는 카드와 빈 연도를 숨기고, 언마운트 함수를 반환
