# NavMenu 반응형 상단 내비게이션 메뉴

데스크톱에서는 서로 독립된 글래스 캡슐 네비게이션 링크를 가로로 표시합니다(`Btn`의 `.BtnP`를 재사용하며, 우측의 `.BtnC`와 동일한 높이 및 질감을 가집니다. 현재 선택된 항목 `.A`는 오목한 그림자로 표시됩니다). 뷰포트 너비가 `<= 700px`일 경우 자동으로 원형 햄버거 버튼으로 축소되며, 클릭 시 `ui/Side` 사이드 드로어 네비게이션이 표시됩니다. 또한 점진적 하이드레이션 정적 렌더링 HTML `<a>` 링크 목록도 지원합니다.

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

- 데스크톱의 `.NavList > .NavLink.BtnP`와 모바일 드로어의 `.NavDrawer > .NavLink`는 동일한 상태를 공유합니다.
- 데스크톱 링크 스타일은 전적으로 `.BtnP`에서 비롯되며, 추가적인 외부 테두리가 없습니다. 왼쪽 가장자리는 페이지 콘텐츠 `.PageW`와 동일한 선상에 위치하므로 마이너스 마진 보정이 필요하지 않습니다.
- SSG 프리렌더링 직접 출력 및 Web 클라이언트 사이드 렌더링 지원
