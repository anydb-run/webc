# 투명 플로팅 탑 고정 내비게이션 바

투명하고 테두리 없는 양쪽 슬롯 내비게이션 바로, `Lg` 레이아웃 토큰 `--w-max` 및 `--pad-x`를 공유하여 아래 콘텐츠와 좌우로 정렬되며, 스크롤 컨테이너에서 아래로 스크롤하면 자동으로 접히고 위로 스크롤하면 떠오르는 기능을 지원하고, `rx.hook(true)` 기반의 `[onNav, navEmit]`을 내보내 페이지 전체가 `--nav-top` 등 외부 상태와 연동되도록 합니다.

## 사용 예시

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## 매개변수 및 내보내기

- 기본 내보내기 `Nav(dom, scroll_view, onState)`: 좌우 슬롯을 마운트하고 스크롤 표시/숨김을 감지하며, `[left, right, unmount]`를 반환합니다
- 이름 지정 내보내기 `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: 기존 내비게이션 노드를 바인딩하고 표시/숨김 상태 알림을 공유합니다
