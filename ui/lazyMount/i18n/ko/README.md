# 비동기 모듈 마운트 및 재시도 로더

로드 시 즉시 [Load](../Load/)를 표시하고, 실패 시 재시도 버튼을 표시합니다. 언로드된 후에는 지연된 결과가 무시됩니다.

## 통합 요점

필수 파라미터는 호스트와 `loader(signal)`입니다. 로더는 모듈을 반환하며, 모듈의 기본 함수는 호스트를 받아 언로드 함수를 반환할 수 있습니다. 로딩이 성공하거나 재시도 버튼이 표시된 후에는 선택적인 `onReady()`가 실행됩니다. `errTextGet()`은 재시도 텍스트를 제공합니다. 언로드 함수를 호출한 후에는 지연된 모듈이 더 이상 마운트되지 않습니다.

## 사용 예시

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => '로딩 실패, 클릭하여 재시도'
)
```

## 매개변수 및 반환값

- `host`: 마운트 컨테이너 노드
- `loader`: Promise를 반환하는 모듈 로딩 함수 `() => import(...)`이며, 기본 내보내기로 `(dom) => unmount`를 제공해야 합니다.
- `onReady`: 선택적 완료 콜백(성공적으로 마운트되거나 재시도 버튼이 렌더링된 후 트리거됨)
- `errTextGet`: 선택적 오류 메시지 읽기 함수 `() => string`
- 정리 함수 `unmount()`를 반환하며, 미완료 로딩을 취소하고 이미 마운트된 하위 뷰를 언마운트합니다.

## 모듈과 데이터 동시 로딩

`lazyView(host, load, render, failed?, onReady?, target?)`은 전용 컨테이너에서 대기 상태를 표시합니다. 시도할 때마다 새로운 `AbortSignal`이 `load`로 전달됩니다. 성공하면 `render(result)`가 호출되며, 이 함수는 정리 함수를 반환할 수 있습니다. 사용자 정의 재시도 버튼이 필요한 경우 `failed(button, host)`를 전달합니다. `target`은 로딩 상태를 표시할 노드를 지정합니다.

[Box](../Box/)의 렌더링 콜백에서 `lazyDialog(card, load, render, failed?)`를 호출하면 팝업에 즉시 포커스가 맞춰지고 `aria-busy`가 표시됩니다. 반환된 정리 함수를 팝업에 전달하면 닫을 때 요청을 취소할 수 있습니다.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```
