# 미니멀 네이티브 Web DOM 프리미티브 라이브러리

제3자 의존성이 없는 브라우저 네이티브 DOM 조작, 이벤트 바인딩 및 멱등 정리 도구 모음으로, 직접 작성하는 보일러플레이트 코드를 대체하고 헤드리스 DOM 테스트와 호환됩니다.

## 사용 예시

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, '확인')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## 내보내기 인터페이스

- 노드 생성: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)`(`type="button"` 자동 설정), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- 노드 읽기/쓰기: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- 트리 조작: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- 이벤트와 정리: `$on(el, evt, fn, opt)`(`tap -> click` 매핑 및 패시브 스크롤 리스너 지원), `$hub(target, evt, fn)`(`WeakMap + Set` 기반으로 대상 이벤트별 단일 네이티브 리스너를 공유하며 0이 되면 자동으로 바인딩 해제), `$esc(fn)`, `un = $un(un_li, onDone)`
