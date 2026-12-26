# 연도별 그룹 날짜 카드 타임라인 네비게이션

블로그 게시물 목록 및 버전 로그용 연도별 그룹화 날짜 카드 목록입니다. 데스크톱에서는 스틱 사이드바 형식을 사용하고, 좁은 화면(`<= 860px`)에서는 페이지 너비에 맞는 일반 목록으로 대체됩니다. CSR 렌더링과 SSG 정적 하이드레이션을 지원합니다.

## 연결 요점

타임라인은 그룹 목록을 데이터 소스로 사용합니다. `onPick(href, name)`이 전달되면 애플리케이션에서 이동을 처리합니다. `init(title, group_li)`는 제목, 연도 그룹 및 총수를 동기화하여 업데이트합니다. `setActive(indexOrHref)`는 현재 항목만 별도로 업데이트합니다. 정적 페이지는 `timelineHydrate(root)`를 호출하여 태그 필터링을 제어하기만 하면 됩니다.

## 사용 예시

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('블로그', [
  ['2026', [['엔진 출시', '12-06', '/blog/release', true, '2026-12-06']]]
])

// 점진적 하이드레이션 정적 DOM(태그 드롭다운 필터 마운트)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## 파라미터 및 내보내기

- `Timeline(dom, onPick = null, extraRender = null)`은 `[init, setActive, unmount]`를 반환합니다.
- `init(title, group_li)`는 제목, 그룹 및 수량을 업데이트합니다. 각 그룹은 `[연도, 글 목록]` 형식이며, 각 글은 `[제목, 날짜, 링크, 선택 여부, ISO 날짜]` 형식입니다. 링크는 기본값이 빈 문자열이고 선택 여부는 기본값이 false입니다. ISO 날짜를 생략할 경우 표시되는 날짜 텍스트를 사용합니다.
- `setActive(indexOrHref)`는 0부터 시작하는 인덱스 또는 링크 주소를 기준으로 현재 항목을 업데이트합니다. `onPick(href, name)`이 전달된 경우, 카드를 클릭하면 기본 이동이 차단되고 콜백이 호출됩니다. 콜백이 반환된 후 애플리케이션에서 내비게이션을 결정합니다.
- `extraRender(act)`는 최초 마운트 시 작업 영역 노드를 받아 버튼이나 컴포넌트를 추가할 수 있으며, 정리 함수를 반환합니다.
- 명명 내보내기 `timelineHydrate(root)`: SSR로 직접 렌더링된 `.TagFilter` 드롭다운을 `ui/TagFilter`로 하이드레이션합니다. 카드의 `data-tag`에 따라 일치하지 않는 카드와 빈 연도 항목을 숨기고 언마운트 함수를 반환합니다.
