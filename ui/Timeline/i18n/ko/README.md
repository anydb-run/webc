# 연도별 그룹 날짜 카드 타임라인 네비게이션

블로그 게시물 목록과 버전 로그를 위한 스틱형 연도 타임라인 네비게이션으로, 데스크톱에서는 외부 그림자 없는 리퀴드 글라스 카드와 `3px double` 선택 테두리로 표시되며, 모바일(`<= 860px`)에서는 자동으로 가로형 고정 스크롤 트랙으로 축소되고 `Side` 전체 아카이브 서랍과 함께 제공됩니다. CSR 렌더링과 SSG 정적 하이드레이션을 지원합니다.

## 사용 예시

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  '블로그',
  [['2026', [['엔진 출시', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// 점진적 하이드레이션 정적 DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## 파라미터 및 내보내기

- 기본 내보내기 `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: `{ setGroups, setActive, setTitle, unmount }`를 반환합니다.
- 명명 내보내기 `timelineHydrate(root, pop_dom, onPick)`: 모바일에서 중앙에 강조된 카드를 표시하고 트리거 버튼에 아카이브 서랍을 연결하며, 언마운트 함수를 반환합니다.
