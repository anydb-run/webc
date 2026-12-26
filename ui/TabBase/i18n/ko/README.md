# 외관을 사용자 정의할 수 있는 탭 네비게이션

[Tab](https://webc.site/zh/ui/Tab)과 [TabLine](https://webc.site/zh/ui/TabLine)은 이 선택 상태와 키보드 조작을 공유합니다. 탭 네비게이션만 필요할 때 바로 사용할 수 있습니다.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', '일'], ['week', '주']],
  'day',
  (value, keyboard) => show(value)
)
```

- 각 항목은 순서대로 값, 레이블, 선택적 `render(button, label)`로 구성됩니다. 렌더링 콜백은 정리 함수를 반환할 수 있습니다.
- 왼쪽/오른쪽 방향키로 순환 전환하고, `Home`과 `End`는 처음과 끝을 선택합니다. 탭 버튼은 `.TabBtn`을 사용하며, 선택 시 `.A`가 추가됩니다.
- `setVal(value, false)`로 전환할 때는 네 번째 파라미터 `onChange(value, keyboard)`가 트리거되지 않습니다. 다섯 번째 파라미터 `onSelect(value, index, previous)`는 외부 뷰 동기화에 사용되며, 초기화와 조용한 전환 시에도 실행됩니다. 최초 호출 시 이전 항목 인덱스는 -1입니다.
- `setLabels(labels)`로 레이블을 제자리에서 업데이트하고, 언마운트 시 `unmount()`를 호출합니다.

## 매개변수와 내보내기

- `TabBase(dom, item_li, active_val, onChange, onSelect)`는 `{ nav, setVal, setLabels, unmount }`를 반환합니다. `item_li`의 각 항목은 `[value, label = '', render?]`이며, `render(button, label)`은 정리 함수를 반환할 수 있습니다. `active_val`이 없으면 첫 번째 항목이 선택됩니다.
- `onChange(value, keyboard)`는 사용자 전환 시 트리거되며, `keyboard`는 키보드로 전환했음을 나타냅니다. `onSelect(value, index, previous)`는 초기화, 사용자 전환, 조용한 전환 후에 트리거되며, 초기화 시 이전 항목 인덱스는 -1입니다.
- `setVal(value, notify = true, keyboard = false)`는 선택 값을 업데이트하며, `notify`가 거짓일 때는 `onChange`를 호출하지 않습니다. `setLabels(label_li)`는 인덱스에 따라 레이블 텍스트를 업데이트하며, 제공되지 않은 항목은 그대로 유지됩니다.
