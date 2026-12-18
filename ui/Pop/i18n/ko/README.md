# 경량 글래스모피즘 플로팅 말풍선 툴팁 컴포넌트

트리거 요소를 중심으로 상하좌우 네 방향에 플로팅 툴팁 말풍선을 마운트하며, 호버, 포커스 또는 제어된 활성화 시 부드럽게 표시됩니다.

## 사용 예시

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## 매개변수 및 반환값

- `dom`: 마운트 대상 호스트 노드
- `triggerRender(trig)`: 트리거 영역 콘텐츠를 마운트하고 정리 함수를 반환할 수 있습니다
- `popRender(tip)`: 말풍선 콘텐츠를 마운트하고 정리 함수를 반환할 수 있습니다
- `pos`: 팝업 방향이며 `'top'`, `'bottom'`, `'left'`, `'right'`를 지원하고 기본값은 `'top'`입니다
- `cls`: 루트 노드에 추가로 적용할 클래스명
- 반환값 `[setOpen, unmount]`: `setOpen(open, extra_cls)`는 제어된 토글 및 추가 상태 클래스(예: `'Done'`)에 사용되며, `unmount()`는 언마운트 및 정리에 사용됩니다
