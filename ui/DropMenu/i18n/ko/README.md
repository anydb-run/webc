# 드롭다운 작업 메뉴

삼각형 버튼을 눌러 작업을 펼칩니다. 메뉴는 브라우저 최상단에 표시되며 팝업 또는 스크롤 목록 안에 배치할 수 있습니다. 메뉴 외부 또는 스크롤 목록을 클릭하면 자동으로 접힙니다.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('더보기', ['이름 변경', '복본 만들기'])
```

- `DropMenu`는 텍스트 작업을 처리하는 데 적합합니다. 단일 항목의 아이콘과 텍스트는 중앙에 정렬됩니다. 여러 항목이 있는 메뉴는 가장 긴 한 줄을 기준으로 너비를 결정하며 텍스트는 왼쪽 정렬됩니다.
- 각 메뉴 항목은 `[콜백, 아이콘 스타일 클래스명?]` 형식입니다. 클래스명을 전달하면 `.클래스명 > .Ico`를 사용하여 아이콘을 설정할 수 있습니다.
- 세 번째 파라미터는 트리거 버튼의 스타일 클래스명입니다. `DropMenu`는 기본적으로 `BtnIco`를 사용합니다.
- `$i18n` 콜백에서 `init(메뉴 이름, 메뉴 항목 텍스트 목록)`을 호출하면 언어를 전환할 수 있습니다. 버튼과 메뉴는 동일한 접근성 이름을 공유하며, 마우스를 올렸을 때 툴팁이 표시되지 않습니다.
- 위아래 방향키로 메뉴를 열거나 포커스를 이동하고, Enter 키로 실행하며, Esc 키로 접어서 트리거 버튼으로 돌아갑니다.
- `unmount()`를 호출하여 컴포넌트와 리스너를 제거합니다.

## 연동 요점

먼저 각 항목의 클릭 콜백을 제공하고, `init(trigger, label_li)`를 사용하여 동일한 순서로 버튼과 메뉴 항목의 이름을 설정합니다. 언어만 변경할 때는 레이블을 다시 설정하면 됩니다. 언마운트 시에는 `unmount()`를 호출합니다.

## 파라미터 및 내보내기

- 기본적으로 `DropMenu(dom, item_li, cls = 'BtnIco')`를 내보내며, `[init, unmount]`를 반환합니다. 각 항목은 `[pick, iconClass?]` 형식이며, `cls`는 트리거 버튼의 스타일 클래스명입니다.
- 명명 내보내기 `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)`는 `[init, buttons, unmount]`를 반환합니다. `panel_cls`는 패널 클래스명을 추가하고, `fit(menu, width, height)`는 플롯 레이아웃을 조정하며, `nextRow(buttons, index, delta)`는 여러 줄 그리드의 방향키 이동을 처리합니다.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)`는 이미 생성된 메뉴 항목 노드를 받아 `[init, unmount]`를 반환합니다. 선택 후 먼저 메뉴를 접고 `onPick(index)`를 호출하며, 링크의 기본 동작에 따른 페이지 이동은 그대로 유지됩니다. 외부 링크 메뉴는 [LinkMenu](https://webc.site/zh/ui/LinkMenu)를 바로 사용할 수 있습니다.

아이콘 패널은 [DropGrid](https://webc.site/zh/ui/DropGrid)를 사용하고, 버튼을 자동으로 수납하려면 [DropBar](https://webc.site/zh/ui/DropBar)를 사용하며, 현재 항목을 표시해야 할 때는 [DropChoice](https://webc.site/zh/ui/DropChoice)를 사용합니다.
