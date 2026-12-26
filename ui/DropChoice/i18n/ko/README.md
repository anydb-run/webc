# 화살표 단일 선택 드롭다운 메뉴

`webc add DropChoice`를 실행하세요. 고정된 제목 옆에서 하나의 모드를 전환하는 데 적합합니다. 현재 항목은 파란색 글씨와 왼쪽 SVG 화살표를 사용하며, 다시 펼쳤을 때 포커스가 현재 항목에 위치합니다.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('휴대폰 로그인', ['비밀번호 로그인', 'SMS 로그인'], 0)
```

- `DropChoice(dom, pick_li, cls?)`는 순서대로 옵션 콜백을 받으며, 트리거 버튼의 기본 스타일은 `BtnIco`입니다.
- `init(title, label_li, index?)`은 스크린 리더 이름, 옵션 텍스트 및 0부터 시작하는 선택 인덱스를 설정합니다. 처음에는 기본값으로 첫 번째 항목이 선택됩니다. 언어를 전환할 때 인덱스를 생략하면 선택 상태를 유지할 수 있습니다.
- 선택 후 메뉴를 접고 해당 콜백을 호출합니다. 위아래 방향키로 포커스를 이동하고, Esc 키로 취소합니다. `unmount()`는 버튼, 패널 및 리스너를 제거합니다.
- 일회성 작업에는 [DropMenu](https://webc.site/zh/ui/DropMenu)를, 아이콘 그리드에는 [DropGrid](https://webc.site/zh/ui/DropGrid)를 사용하세요.
