# 미니멀 네이티브 Web DOM 프리미티브 라이브러리

제3자 의존성이 없는 브라우저 네이티브 DOM 조작, 이벤트 바인딩 및 멱등 정리 도구 모음으로, 직접 작성하는 보일러플레이트 코드를 대체하고 헤드리스 DOM 테스트와 호환됩니다.

## 연결 요점

노드를 생성한 후 `$on`으로 각 이벤트의 언바인드 함수를 저장합니다. `$un(un_li, onDone)`으로 이 함수들을 하나의 언로드 함수로 합치면 실행 시 역순으로 해제한 뒤 `onDone`을 호출합니다. 로컬 뷰를 교체할 때 `$unClear(un_li)`는 현재 목록만 비우므로 이후에도 계속 수집할 수 있습니다.

## 사용 예시

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, '확인')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## 내보내기 인터페이스

- 노드 생성: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)`(자동으로 `type="button"` 설정), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- 노드 읽기/쓰기: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$one(root, cls)`, `$find(root, cls)`, `$style(el, obj)`
- 트리 조작: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(el)`, `$clear(el)`, `$root()`
- 이벤트와 정리: `$on(el, evt, fn, opt)`(`tap -> click` 매핑 및 패시브 스크롤 리스너 지원), `$hub(target, evt, fn)`(`WeakMap + Set` 기반으로 대상 이벤트별 단일 네이티브 리스너를 공유하며 0이 되면 자동으로 바인딩 해제), `$esc(fn)`, `un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])`는 반복 호출 가능한 언로드 함수를 반환합니다. 최초 언로드 시 먼저 역순으로 정리 함수를 실행한 뒤 루트 노드를 제거합니다.
- `$trimChildren(el, count)`는 앞의 `count`개 자식 요소를 유지하고 초과되는 끝부분 요소를 제거합니다. 목록 업데이트 후 기존 노드를 재사용할 수 있습니다.
- `$onEsc(el, close, enabled?)`는 Esc 키가 눌렸을 때 이벤트 전파를 막고 `close()`를 호출합니다. IME 글자 조합 중에는 무시합니다. 판단 함수를 전달하면 `enabled()`가 true일 때만 처리하고, 그 외에는 상위 계층이 계속 응답하도록 합니다. 언바인드 함수를 반환합니다.
- `dom/resize.js`에서 `resizeBind`를 기본적으로 임포트합니다. `resizeBind(resize, ...el_li)`는 동일한 `ResizeObserver`로 여러 노드를 감시하며, 감시를 끊는 함수를 반환합니다.
- `dom/resize.js`에서 `watchLayout`을 named import로 가져옵니다. `watchLayout(onChange, ...el_li)`는 요소 크기 변경과 `document.fonts` 로드 완료 이벤트를 동시에 모니터링하고, 멱등한 cleanup 함수를 반환합니다.
- `dom/detach.js`에서 `onDetach`와 `onLeave`를 네임드 임포트합니다. `onDetach(el, onRemove)`는 공유형 지연 로딩 `MutationObserver`를 통해 마운트된 노드가 문서에서 탈리되면 한 번만 콜백됩니다. `onLeave(el, onRemove)`는 노드 언마운트와 비-BFCache 페이지의 `pagehide`를 통합하여 한 번만 트리거되도록 보장합니다.

## 스크롤, 대기 및 계층별 닫기

- `dom/point.js`에서 `pointOn`을 기본 임포트합니다. `pointOn(document, fn)`은 전 페이지의 포인터 이동을 구독합니다. `document` 대신 요소를 전달하면 해당 요소 및 하위 노드에서의 이동만 수신합니다. 전 페이지가 동일한 입력 소스를 공유합니다. 원시 포인터 업데이트가 지원되는 환경에서는 리스닝을 한 번만 등록하며, 기타 환경에서는 공유 레이어가 마우스와 터치 입력을 통합 변환합니다. 콜백은 동일한 좌표, 포인터 번호, 타입 및 대상 요소를 읽습니다. 호출 시 반환된 함수로 구독을 취소하며, 마지막 구독자가 이탈하면 리스닝이 해제됩니다.
- `$lang(el)` 은 요소 자체 또는 가장 가까운 조상 요소의 언어 태그를 읽습니다. 선언이 없거나 태그가 비어 있으면 `undefined`를 반환하며, 토크나이저에 전달하는 데 적합합니다.
- `$pointX(rect, event, width = 1)` 과 `$pointY(rect, event, height = 1)` 는 측정된 직사각형을 직접 사용하여 가로 또는 세로 좌표를 각각 반환하며, 레이아웃을 다시 읽지 않습니다.
- `$point(el, event, width = 1, height = 1)`은 포인터 위치를 요소 내부의 `[x, y]` 좌표로 변환합니다. 기본적으로 상대 위치를 반환하며, 원본 이미지의 너비와 높이를 전달하면 이미지 좌표를 얻을 수 있습니다. 소수점과 범위를 벗어난 값도 유지하여 드래그 시 연속 계산을 할 수 있습니다.
- `$motionReduce()`는 시스템의 "동적 효과 줄이기" 설정을 나타내는 미디어 쿼리 객체를 반환합니다. `.matches`를 읽어 현재 설정을 확인하고 `change` 이벤트를 감시해 변경 사항을 반영합니다. 환경에 `matchMedia`가 없는 경우 `undefined`를 반환합니다.
- `$reveal(view, item, block = 'nearest')`는 지정된 세로 컨테이너만 스크롤해 현재 옵션을 가시 영역으로 표시합니다. `'center'`를 전달하면 옵션을 중앙에 정렬합니다. 메뉴, 검색 결과, 드롭다운 목록에 적합합니다.
- `$busy(el, active)`는 `aria-busy`를 설정하거나 제거합니다. `$loadBox(host, target?)`는 호스트 안에 [Load](https://webc.site/zh/ui/Load) 대기 애니메이션을 추가하고 플레이스홀더 노드를 반환합니다. 기본적으로 플레이스홀더 노드를 'busy' 상태로 표시하며, `target`을 전달하면 해당 컨테이너를 표시합니다. 로딩이 끝나면 플레이스홀더 노드를 제거하고 `$busy(target, false)`로 외부 컨테이너의 상태를 초기화합니다.
- `$loadWait(task, signal)`은 팝업 모듈을 대기하는 동안 플로팅 `Load`를 표시하고 원본 작업의 결과를 반환합니다. 사용 전에 `../Load/_.js`를 임포트해야 합니다. 작업이 끝나거나 취소 신호를 받으면 애니메이션을 제거합니다. 동적 임포트는 계속 완료되므로 마운트 전에 `signal.aborted`를 확인해야 합니다.
- `dom/layer.js`에서 `layerBind`를 기본적으로 임포트합니다. 오버레이를 열 때 `layerBind(mask, close)`를 호출하고, 닫거나 언로드할 때 반환된 정리 함수를 실행합니다. [Box](https://webc.site/zh/ui/Box)와 [Side](https://webc.site/zh/ui/Side)는 닫는 순서를 공유하며, Esc 키는 마지막으로 열린 오버레이만 처리합니다. `close`를 생략하면 해당 레이어를 잠가 아래층이 실수로 닫히는 것을 방지할 수 있습니다.
