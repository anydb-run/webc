# 아래로 스크롤하면 숨기고 위로 스크롤하면 표시

스크롤 컨테이너의 방향을 감지하고, 디바운스 임계값을 적용하여 네비게이션 바 또는 플로팅 툴바의 접기/펼치기 상태를 트리거합니다。

## 사용 예시

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## 매개변수 및 반환값

- `scroll_view`：스크롤 감지 컨테이너 요소
- `onChange(hide)`：상태 변경 콜백, 아래로 스크롤 시 숨기려면 `true`를, 위로 스크롤 시 표시하려면 `false`를 전달
- `offset = 48`：상단 안전 임계값, 스크롤 거리가 이 값을 초과하지 않으면 항상 표시
- `delta = 6`：디바운스 단계 임계값, 미세한 떨림을 필터링하여 빈번한 깜박임을 방지
- 스크롤 감지를 해지하는 클린업 함수 `unmount()` 반환
