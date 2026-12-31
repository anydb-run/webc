# Side 사이드 드로워 패널

글래스모피즘 슬라이드 사이드 드로어 컴포넌트로, `ui/Scroll` 가상 스크롤과 오버레이 닫기, Esc 단축키 및 모바일 스와이프 제스처 닫기 기능이 내장되어 있습니다.

## 연결 요점

호스트와 `render(body, close)`를 전달하여 드로어를 생성한 후, `open()`을 호출하여 표시합니다. `close()`는 드로어를 숨기되 내용은 유지하며, 선택적인 `onClose()`가 함께 실행됩니다. 영구적으로 제거하려면 `unmount()`를 호출하면 내용 렌더링 함수가 반환한 정리 로직도 함께 실행됩니다.

## 사용법

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = '서랍 내용'
  item.onclick = close
  body.append(item)
})

side.open()
```

## 매개변수

- `dom`: 드로워 노드를 마운팅할 부모 컨테이너
- `render(body, close)`: 콘텐츠 렌더링 콜백, 클린업 함수를 반환할 수 있음
- `side`: 슬라이드아웃 방향, 선택값 `'left'`(기본값), `'right'`, `'top'`, `'bottom'`
- `onClose`: 닫힐 때 실행되는 콜백

`{ open, close, toggle, isOpen, body, sync, unmount }`를 반환합니다.
