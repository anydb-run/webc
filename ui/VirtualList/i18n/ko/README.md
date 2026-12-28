# VirtualList 가상 목록

`Scroll`과 함께 사용하여 보이는 범위 내의 긴 목록을 렌더링하며, 줄 바꿈과 동일한 높이의 그리드 행을 지원합니다. 데모에는 1만 개의 레코드가 포함되어 있습니다.

`VirtualList(view, list, estimate, render, grid = false)`는 `{ init, reveal, unmount }`를 반환합니다.

- `view`에는 `scrollView(inner)`를 전달하고, `list`는 옵션을 담는 요소로 보통 `inner`를 사용합니다.
- `estimate`는 각 행의 예상 높이(픽셀 단위)로 그리드 간격은 포함하지 않습니다. 다중 열 그리드인 경우 `grid = true`를 전달합니다.
- `render(start, end)`는 직접 자식 요소를 동기적으로 업데이트하며, 범위는 시작 지점을 포함하고 끝 지점은 포함하지 않습니다. 클릭 시에는 로컬 순번에 `start`를 더해야 합니다.
- `init(count)`는 데이터가 변경된 후 위치를 재설정합니다. 최대 32개 항목일 경우 모든 항목을 직접 렌더링합니다.
- `reveal(index, block)`은 지정된 항목으로 이동하며, 기본적으로 필요한 만큼만 스크롤합니다. `'center'`를 전달하여 중앙에 정렬할 수도 있습니다.
- `unmount()`는 리스너를 해제하고 자리 표시자 스타일을 복원합니다. 목록의 자식 요소는 호출 측에서 관리합니다.
