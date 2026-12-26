# 스크롤 앵커 하이라이트 추적

가볍고 순수한 JS 스크롤 리스너로, 뷰포트 또는 스크롤 컨테이너 내에서 현재 읽고 있는 제목의 인덱스를 실시간으로 계산하여 사이드바 목차의 자동 하이라이트를 제어합니다. 또한 제목 자동 스캔 도구 `spyScan`도 제공합니다.

## 연결 요점

읽기 순서대로 정렬된 제목 노드와 `onActive(index, el)`을 전달합니다. 바인딩 시 즉시 현재 항목을 동기화하고, 이후에는 해당 항목이 변경된 경우에만 콜백을 호출합니다. 본문이 재생성된 후에는 기존 리스너를 먼저 해제한 뒤, 새로운 제목 목록으로 다시 바인딩합니다.

## 사용 예시

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## 매개변수 및 내보내기

- 기본 내보내기 `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: `target_li`는 요소 배열로 고정되며, `scroll_view`의 스크롤 이벤트를 리스닝하고, 활성화된 요소 인덱스가 변경되면 `onActive(idx, el)`을 콜백으로 호출하며, 정리 함수 `unmount()`를 반환
- 명명 내보내기 `spyScan(container, sel = 'h2[id], h3[id]')`: 컨테이너 내에서 `id` 속성을 가진 제목 요소를 스캔하여 `[[id, text, level, el], ...]`를 반환합니다.
