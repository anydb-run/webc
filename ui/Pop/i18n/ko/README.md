# 경량 글래스모피즘 플로팅 말풍선 툴팁 컴포넌트

툴팁은 트리거 요소의 위, 아래, 왼쪽, 오른쪽에 배치할 수 있습니다. 마우스를 올리거나 키보드로 포커싱하면 표시되며, 마우스를 클릭한 후 떼면 숨겨집니다. 툴팁을 계속 보이게 하거나 콘텐츠와 상호작용해야 할 경우 `setOpen(true)`를 호출하고, 사용이 끝나면 `setOpen(false)`를 호출하여 고정 상태를 해제합니다.

## 연동 핵심 사항

트리거 영역과 툴팁 콘텐츠를 각각 생성하는 두 개의 렌더링 함수가 필요합니다. 두 함수 모두 정리 함수를 반환할 수 있습니다. 수동으로 제어할 때는 `setOpen(true, cls)`로 열고 상태 스타일을 추가하며, `setOpen(false)`로 닫고 `unmount()`로 두 영역을 해제합니다.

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
- `pos`: 팝업 방향. `'top'`, `'bottom'`, `'left'`, `'right'`를 지원하며 기본값은 `'top'`입니다. `'start'` 또는 `'end'`를 사용하면 툴팁이 페이지의 글쓰기 방향에 따라 자동으로 위치가 바뀝니다.
- `cls`: 루트 노드에 추가로 적용할 클래스명
- 반환값 `[setOpen, unmount]`: `setOpen(open, extra_cls)`는 제어된 토글 및 추가 상태 클래스(예: `'Done'`)에 사용되며, `unmount()`는 언마운트 및 정리에 사용됩니다
