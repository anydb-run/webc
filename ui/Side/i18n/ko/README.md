# Side 사이드 드로워 패널

글래스모피즘 슬라이드 사이드 드로어 컴포넌트로, `ui/Scroll` 가상 스크롤과 오버레이 닫기, Esc 단축키 및 모바일 스와이프 제스처 닫기 기능이 내장되어 있습니다.

## 사용법

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = '서랍 내용'
  item.onclick = close
  body.append(item)
})

side.open()
```

## 매개변수

- `dom`: 드로워 노드를 마운팅할 부모 컨테이너
- `side`: 슬라이드아웃 방향, 선택값 `'left'`(기본값), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: 콘텐츠 렌더링 콜백, 클린업 함수를 반환할 수 있음
- `onClose`: 닫힐 때 실행되는 콜백

`{ open, close, toggle, isOpen, body, sync, unmount }`를 반환합니다.
