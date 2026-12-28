# NavMenu 반응형 상단 내비게이션 메뉴

데스크톱에서는 서로 독립적인 글래스 캡슐 내비게이션 링크를 가로로 표시합니다(`Btn`의 `.BtnP`를 재사용하며, 오른쪽의 `.BtnC`와 동일한 높이와 질감을 가집니다. 현재 선택된 항목 `.A`는 오목한 그림자로 표시됩니다). 뷰포트 너비가 `<= 700px`일 경우 자동으로 원형 햄버거 버튼으로 축소됩니다. 처음 클릭 시 `ui/Side` 사이드 드로어 내비게이션을 필요에 따라 로드하며, 점진적 하이드레이션이 적용된 정적 렌더링 HTML `<a>` 링크 목록도 지원합니다.

## 연동 요점

`NavMenu(dom, pop_dom?, onPick?)`을 호출하여 마운트하면 `[init, setActive, unmount]`를 반환합니다. `init(items, active?)`를 사용하여 링크와 현재 페이지를 동시에 설정하며, 각 항목은 `[label, href]`만 필요합니다. 현재 페이지는 링크 주소 또는 0부터 시작하는 인덱스를 전달할 수 있으며, 생략 시 이전 선택을 유지합니다. 현재 페이지만 단독으로 전환하려면 `setActive(key)`를 사용합니다.

데스크톱 내비게이션과 모바일 드로어는 선택적인 `onPick(href, index, label)`을 공유하며, 반환값은 필요 없습니다. 콜백을 전달하면 애플리케이션에서 이동을 처리합니다. 정적 내비게이션은 `navMenuHydrate`를 호출하여 기존 링크에 바인딩하고, 언마운트 시 반환된 정리 함수를 호출합니다.

## 사용법

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// 클라이언트 렌더링
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['홈', '/zh/'],
  ['문서', '/zh/doc/dev'],
  ['컴포넌트', '/zh/ui/']
], '/zh/')

// SSG 정적 HTML 점진적 하이드레이션（SEO 직출 <a> 태그 유지）
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## 기능

- 데스크톱의 `.NavList > .NavLink.BtnP`와 모바일 드로어의 `.NavDrawer > .NavLink`는 동일한 상태를 공유합니다.
- 데스크톱 링크 스타일은 전적으로 `.BtnP`에서 비롯되며, 추가적인 외부 테두리가 없습니다. 왼쪽 가장자리는 페이지 콘텐츠 `.PageW`와 동일한 선상에 위치하므로 마이너스 마진 보정이 필요하지 않습니다.
- SSG 프리렌더링 직접 출력 및 Web 클라이언트 사이드 렌더링 지원

## 파라미터 및 내보내기

- 기본 내보내기는 `NavMenu(dom, pop_dom = null, onPick = null)`이며, `[init, setActive, unmount]`를 반환합니다. `pop_dom`은 모바일 드로어를 마운트할 컨테이너이며, 생략 시 메뉴 루트 노드를 사용합니다.
- `init(items, active = 이전 선택)`는 링크 목록과 현재 항목을 설정합니다. 각 항목은 `[label, href]` 형식이며, `active`는 링크 주소 또는 0부터 시작하는 인덱스를 전달할 수 있습니다.
- `setActive(indexOrHref)`는 현재 항목을 업데이트하고 모바일 드로어를 접습니다. `onPick(href, index, label)`는 데스크톱 또는 드로어에서 클릭 시 트리거되며, 트리거 전에 이미 현재 항목이 업데이트되고 기본 이동이 차단됩니다.
- 명명 내보내기 `navMenuHydrate(root, pop_dom = $root(), onPick = null)`는 미리 렌더링된 `.NavMenu`를 제어합니다. `pop_dom`은 기본으로 페이지 루트 노드이며, 언마운트 함수를 반환합니다. 버튼이나 목록이 없는 경우 빈 작업 함수를 반환합니다.
