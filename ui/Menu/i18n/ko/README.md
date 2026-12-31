# 스티키 블러 사이드바 내비게이션 메뉴

이음새 없는 리퀴드 글래스 상단 고정형 사이드 내비게이션 패널(외부 그림자 없음)로, `var(--nav-top, 68px)`를 통해 상단 내비게이션 바가 접히거나 나타날 때 부드럽게 연동하여 위치를 조정하고 표시 영역 높이를 제한하며, 제목 구분선, 다단계 들여쓰기(`.L3`), 현재 상태의 왼쪽 파란색 표시 막대를 내장하고 CSR 동적 렌더링과 SSG 점진적 하이드레이션을 지원합니다.

## 연결 요점

`[label, href, active, level]` 목록을 전달하면 링크의 기본 동작을 유지할 수 있습니다. 사이트 내부 탐색이 필요한 경우 `onPick(href, index, label)`을 전달하면 선택된 항목이 먼저 업데이트됩니다. 기존 정적 메뉴는 `menuHydrate`를 사용하여 바로 바인딩할 수 있습니다. 언마운트 시에는 해당 정리 함수를 호출하세요.

## 사용 예시

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('문서', [
  ['빠른 시작', '#start', true],
  ['디렉터리 구조', '#tree', false, 3]
])

// 점진적 하이드레이션 정적 렌더링 DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## 파라미터 및 내보내기

- `Menu(dom, onPick = null, cls = '')`는 사이드바를 마운트하고 `{ root, init, setActive, unmount }`를 반환합니다. `cls`는 루트 노드의 클래스 이름에 추가됩니다.
- `init(title, item_li)`는 제목과 링크 목록을 동기적으로 업데이트합니다. 각 항목은 `[label, href, active?, level?]` 형식이며, `level`이 2보다 크면 `.L3` 등과 같은 들여쓰기 클래스를 사용하고, 생략 시에는 1급 항목으로 처리합니다. 제목이 빈 문자열이면 제목 표시줄을 숨깁니다.
- `setActive(indexOrHref)`는 0부터 시작하는 인덱스 또는 링크 주소를 기준으로 현재 항목을 업데이트하고 가시적인 위치로 스크롤합니다.
- `onPick(href, index, label)`을 전달하면 링크를 클릭하기 전에 현재 항목이 업데이트되고 기본 이동이 차단되며 콜백이 호출됩니다. 콜백이 반환된 후 애플리케이션에서 탐색을 결정합니다.
- 명명 내보내기 `menuHydrate(root, onPick = null)`은 미리 렌더링된 `.Menu` 노드를 직접 제어하고 `[setActive, unmount]`를 반환합니다. 노드에 `.MenuList`가 없는 경우 빈 작업 함수를 반환합니다.
