# 문서 목차 개요 탐색

`Menu`와 `scrollSpy` 조합을 기반으로 한 우측 플로팅 목차 컴포넌트로, 문서 컨테이너에서 `id`가 있는 제목을 자동 스캔하고, 스크롤 연동 하이라이트 및 SSG 정적 목차 직접 하이드레이션을 지원합니다.

## 연동 핵심 사항

먼저 본문을 마운트한 다음, `spyScan(article)`의 결과를 목차에 전달합니다. 글을 전환한 뒤 `init(title, src)`를 호출하면 컴포넌트가 기존의 스크롤 리스너를 교체합니다. 사용자 지정 스크롤 컨테이너를 사용할 경우, 같은 컨테이너를 목차에 전달하세요. 언마운트할 때는 `unmount()`를 호출합니다.

## 사용 예시

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR 자동 스캔 렌더링
const [init, unmount] = Toc(aside)
init('목차', spyScan(article_el))

// SSG 정적 하이드레이션
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## 파라미터 및 내보내기

- `Toc(dom, scroll_view = window, offset = 110)`는 `[init, unmount]`를 반환합니다.
- `init(title, src)`는 제목과 목차를 동기적으로 업데이트합니다. `src`는 `[[id, label, level, el?], ...]` 배열로, `spyScan` 출력과 일치합니다.
- 명명 내보내기 `tocHydrate(root, scroll_view = window, offset = 110)`: 정적 렌더링된 `.Menu.Toc` 노드를 인수받아 스크롤 하이라이트를 바인드하고, 언마운트 함수를 반환합니다.
