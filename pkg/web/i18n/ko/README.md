# @webc.site/web

브라우저 네이티브 DOM 최소 조작 원시 라이브러리. 가상 DOM 및 런타임 템플릿 파싱 오버헤드 없음.

모든 인터페이스는 [Lynx](https://lynxjs.org/) 빌드 모드에서 [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild)로 등가한 [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) 노드 원시로 자동 매핑됩니다.

## 사용

데모는 [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js)에서 가져왔습니다:

```js
import { $add, $btn, $div, $on, $style, $toggle, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// 클릭 시 복사 동작이 있는 상태 바를 마운트하고 언마운트 함수를 반환
const mount = (dom) => {
  const root = $div('Copy'),
    btn = $btn('Btn'),
    status = $div('Status')

  $txt(btn, 'Copy URL')
  $txt(status, 'Idle')
  $style(root, { display: 'flex', gap: '8px' })
  $add(root, btn, status)
  $add(dom, root)

  const unTap = $on(btn, 'tap', async () => {
    await clipWrite(TEXT)
    $toggle(root, 'Done', true)
    $txt(status, 'Copied')
  })

  return () => {
    unTap()
    $rm(dom, root)
  }
}

export default mount
```

## 인터페이스

### 노드 생성

다음 함수들은 해당 태그 요소를 생성하며, 비공백 `cls`를 전달할 경우 `className`을 설정합니다:

- `$new(tag, cls)`: 임의의 태그 이름으로 요소 생성
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: 일반적인 의미론적 노드 생성
- `$btn(cls)`：`type="button"` 네이티브 버튼 노드 생성(키보드 Enter/Space, 포커스 및 접근성 지원 내장)
- `$scroll(cls)`: 스크롤 컨테이너 요소 생성
- `$root()`: `document.body` 반환

### 노드 조작

- `$txt(el, text)`: `textContent` 설정. `null` 또는 `undefined`를 전달하면 빈 문자열로 설정
- `$cls(el, cls)`: 요소의 `className` 덮어쓰기
- `$toggle(el, cls, on)`：`classList.toggle` 기반으로 필요에 따라 단일 클래스명 추가/제거(다른 클래스명 덮어쓰지 않음, 불리언 결과 반환)
- `$attr(el, key, val)`: 속성 값 작성. `val`이 `true`이면 빈 속성 작성, `false`/`null`/`undefined`이면 속성 제거
- `$style(el, style_obj)`: 인라인 스타일 문자열 또는 스타일 객체 직접 병합 지원
- `$add(parent, ...child_li)`: 끝에 하위 노드 일괄 추가
- `$ins(parent, child, ref)`: `ref` 노드 앞에 하위 노드 삽입 (`ref` 생략 시 끝에 추가)
- `$rm(parent, child)`：`child.remove()` 우선 호출로 멱등적 노드 제거(지원 불가 시 `parent.removeChild`로 폴백)

### 이벤트 리스닝

- `$on(el, evt, fn, opt)`：이벤트 리스너 바인딩 후 언바인드 함수 반환; `tap`을 `click`으로 자동 매핑, `scroll`/`wheel`/`touchstart`/`touchmove`에 기본 `{ passive: true }` 적용
- `$esc(fn)`: `document.body`에서 `keyup`의 `Escape` 키 리스닝. 현재 포커스가 `INPUT` 또는 `TEXTAREA` 내부이면 먼저 블러를 실행하고, 그렇지 않으면 `fn()`을 트리거하며 언바인딩 함수 반환

### css 및 cssLoad

`@webc.site/web/css.js`에서 import하여, 독립 빌드 및 온라인 URL import 컴포넌트가 자동으로 스타일 중복 제거 마운팅에 활용:

- `css(txt, root = document)`: 텍스트 내용 기준으로 `root`에서 중복 제거. 우선 `CSSStyleSheet` 및 `adoptedStyleSheets`로 주입하고, 미지원 시 `<style>` 노드로 폴백 작성
- `cssLoad(url, doc = document)`: 정규화된 URL 기준으로 중복 제거하여 `document.head`에 `<link rel="stylesheet">` 추가

### clipWrite

`@webc.site/web/clip.js`에서 import하여, 브라우저 `navigator.clipboard.writeText(text)`를 호출해 텍스트를 작성합니다.

### scrollBind

`@webc.site/web/scroll.js`에서 import:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: `view`와 `inner`에 호버 드래그 가상 스크롤바 `bar` / 슬라이더 `si` 바인딩. `ResizeObserver` 및 마이크로태스크로 크기 자동 동기화하며 `[sync, unmount]` 제어 튜플 반환.
