# 문서 목차 개요 탐색

`Menu`와 `scrollSpy` 조합을 기반으로 한 우측 플로팅 목차 컴포넌트로, 문서 컨테이너에서 `id`가 있는 제목을 자동 스캔하고, 스크롤 연동 하이라이트 및 SSG 정적 목차 직접 하이드레이션을 지원합니다.

## 사용 예시

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// CSR 자동 스캔 렌더링
const [setSource, setTitle, unmount] = Toc(aside, '목차', article_el)

// SSG 정적 하이드레이션
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## 파라미터 및 내보내기

- 기본 내보내기 `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src`는 컨테이너 요소 또는 `[[label, id, level], ...]`를 지원하며, `[setSource, setTitle, unmount]`를 반환합니다.
- 명명 내보내기 `tocHydrate(root, scroll_view = window, offset = 110)`: 정적 렌더링된 `.Menu.Toc` 노드를 인수받아 스크롤 하이라이트를 바인드하고, 언마운트 함수를 반환합니다.
