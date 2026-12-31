# 자동 배치되는 아이콘 메뉴

`webc add DropGrid`를 실행합니다. 원형 삼각형 버튼이 아이콘 패널을 펼치며, 도구 모음과 로그인 팝업에 적합합니다. 패널은 컨테이너 너비, 뷰포트 여유 공간, 가장 긴 레이블에 따라 행·열 수를 결정하고, 마지막 행은 중앙 정렬됩니다. 높이가 부족하면 스크롤할 수 있습니다.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('더 보기', ['복사', '공유'])
```

- `DropGrid(dom, item_li, cls?)`는 `dom`의 너비를 사용하여 아이콘을 배치합니다. `cls`는 트리거 버튼 스타일이며 기본값은 `BtnC`입니다.
- 각 항목은 `[콜백, 아이콘 클래스명]` 형식이며, `.CopyIcon > .Ico`를 통해 아이콘을 설정합니다. `init(title, label_li)`는 버튼의 스크린 리더 이름과 옵션 텍스트를 동기화하여 업데이트하고, 이미 펼쳐진 패널은 다시 측정됩니다.
- 방향키로 행을 넘거나 좌우로 이동하고, Enter로 실행, Esc로 접어서 포커스를 버튼으로 되돌립니다. 이 컴포넌트는 [DropMenu](https://webc.site/zh/ui/DropMenu)의 위치 지정 및 닫기 로직을 재사용합니다. 제거하기 전에 `unmount()`를 호출하세요.
- 바깥쪽에서 일부 버튼을 직접 표시할 수 있도록 하려면 [DropBar](https://webc.site/zh/ui/DropBar)를 사용하세요.
