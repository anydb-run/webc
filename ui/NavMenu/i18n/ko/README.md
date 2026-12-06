# NavMenu 반응형 상단 내비게이션 메뉴

데스크톱에서는 글래스 캡슐 내비게이션 링크를 가로로 표시하며（현재 활성화 항목에 이중 테두리 하이라이트 `.A` 적용）, 뷰포트 폭이 `<= 700px`이면 자동으로 원형 햄버거 버튼으로 접히고, 클릭 시 `ui/Side` 사이드 드로어 내비게이션이 팝업되며, 점진적 하이드레이션 정적 렌더링의 HTML `<a>` 링크 목록도 지원한다.

## 사용법

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// 클라이언트 렌더링
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['홈', '/zh/', true],
    ['문서', '/zh/doc/dev', false],
    ['컴포넌트', '/zh/ui/', false]
  ],
  document.body
)

// SSG 정적 HTML 점진적 하이드레이션（SEO 직출 <a> 태그 유지）
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## 기능

- 데스크톱 `.NavList > .NavLink`와 모바일 드로어 `.NavDrawer > .NavLink`가 동일한 상태를 공유
- 활성 상태 `.A`에 글래스모피즘과 `3px double` 이중 테두리 질감 적용
- SSG 프리렌더링 직출、Web CSR 및 Lynx PAPI 크로스 플랫폼 지원
