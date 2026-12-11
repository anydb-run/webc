# 스티키 블러 사이드바 내비게이션 메뉴

이음새 없는 리퀴드 글래스 상단 고정형 사이드 내비게이션 패널(외부 그림자 없음)로, `var(--nav-top, 68px)`를 통해 상단 내비게이션 바가 접히거나 나타날 때 부드럽게 연동하여 위치를 조정하고 표시 영역 높이를 제한하며, 제목 구분선, 다단계 들여쓰기(`.L3`), 현재 상태의 왼쪽 파란색 표시 막대를 내장하고 CSR 동적 렌더링과 SSG 점진적 하이드레이션을 지원합니다.

## 사용 예시

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  '문서',
  [
    ['빠른 시작', '#start', true],
    ['디렉터리 구조', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// 점진적 하이드레이션 정적 렌더링 DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## 파라미터 및 내보내기

- 기본 내보내기 `Menu(dom, title, item_li, onPick)`: 항목은 `[label, href, active, level]` 형식이며, `{ setItems, setActive, setTitle, unmount }`를 반환합니다.
- 명명 내보내기 `menuHydrate(root, onPick)`: 미리 렌더링된 `.Menu` 노드를 직접 인수하며, `[setActive, unmount]`를 반환합니다.
