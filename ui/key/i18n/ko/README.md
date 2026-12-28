# 키보드 입력 상태 판단 및 접근성 트리거

편집 가능한 입력 요소 판단 및 Enter / Space 키보드 활성화 바인딩을 제공하여, 사용자 정의 버튼과 전역 단축키에서 사용할 수 있습니다.

## 연결 포인트

사용자 정의 컨트롤에 키보드 활성화를 연결할 때는 `onKeyTap(el, fn)`으로 Enter 키와 스페이스바를 바인딩하고, 언마운트 시 반환된 바인딩 해제 함수를 실행합니다. 네이티브 버튼에는 이미 키보드 활성화 동작이 있습니다. 페이지 단축키를 사용할 때는 먼저 `isEditable(event.target)`로 텍스트 입력을 제외할 수 있습니다.

## 사용 예시

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## 내보내기 인터페이스

- `isEditable(el)`：노드가 `INPUT`, `TEXTAREA`, `SELECT` 또는 편집 가능한 영역인지 판단합니다
- `onKeyTap(el, fn)`：네이티브가 아닌 버튼 노드에 `Enter` 및 `Space` 키 트리거를 바인딩하고 언바인딩 함수를 반환합니다

## 목록, 그리드 및 탭

- `verticalStep(event)`는 위쪽 키를 누르면 `-1`을, 아래쪽 키를 누르면 `1`을 반환합니다.
- `horizontalStep(event, root?)`는 읽기 방향에 따라 좌우 키를 처리합니다. 기본적으로 문서 방향을 사용하며, 컨테이너를 전달하면 컨테이너의 실제 레이아웃 방향에 따라 판단합니다.
- 두 함수는 해당 방향 키의 기본 동작만 막습니다. 다른 키, 입력기 조합 중의 키, 이미 처리된 이벤트 모두 `0`을 반환합니다.
- `cycleIndex(index, delta, size)`는 단계 `1` 또는 `-1`에 따라 목록의 양 끝에서 순환합니다. 선택된 항목이 없으면 첫 항목 또는 마지막 항목에서 시작하며, 빈 목록은 `-1`을 반환합니다.
