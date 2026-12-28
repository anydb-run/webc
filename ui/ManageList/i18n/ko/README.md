# 우선순위와 작업 메뉴가 있는 목록

우선순위가 높은 순서대로 표시하며, 우선순위가 같은 경우 원래 순서를 유지합니다. 현재 계정 또는 주요 연락처를 첫 행에 배치하는 데 적합합니다. 원본 목록은 수정되지 않습니다.

```js
const unmount = ManageList(
  dom,
  [['Mira', 2], ['Kai', 1]],
  ([, state]) => state,
  ([name], { row, menu }) => {
    const label = $span(),
      init = menu([[() => select(name)]])
    $txt(label, name)
    $add(row, label)
    init(name, ['선택'])
  }
)
```

`render(item, { row, tools, menu, un_li })`는 각 데이터에 대해 한 번씩 실행됩니다. 본문은 `row`에, 아바타 또는 추가 버튼은 `tools`에 연결합니다. 도구 영역이 비어 있으면 자동으로 생략됩니다.

`menu([[pick, iconClass?], ...])`는 [DropMenu](https://webc.site/zh/ui/DropMenu)를 사용하며, 선택 후 `pick(trigger)`를 호출합니다. 반환된 `init(title, label_li)`는 해당 위치의 텍스트를 즉시 업데이트할 수 있습니다. 추가 리스너 및 하위 컴포넌트 정리 함수는 `un_li`에 추가하고, 페이지를 떠날 때 `unmount()`를 호출합니다.

## 매개변수 및 내보내기

`ManageList(dom, item_li, priority, render)`는 언마운트 함수를 반환합니다.

- `dom`은 마운트 컨테이너, `item_li`는 원본 데이터 배열, `priority(item)`은 숫자 우선순위를 반환하며, 높은 순서대로 안정적으로 정렬됩니다. 원본 배열은 수정되지 않습니다.
- `render(item, context)`는 각 데이터에 대한 콘텐츠를 생성하며, `context`에는 `row`, `tools`, `menu`, `un_li`가 포함됩니다. `row`는 메인 행 노드, `tools`는 도구 영역 노드, `un_li`는 리스너 및 하위 컴포넌트 정리 함수를 수집합니다.
- `menu(action_li)`는 작업 메뉴를 생성하며, `action_li`의 각 항목은 `[pick, iconClass?]` 형식입니다. DropMenu의 초기화 함수 `init(title, label_li)`를 반환합니다.
