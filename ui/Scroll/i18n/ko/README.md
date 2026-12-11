# 경량 가상 오버레이 스크롤바 컨테이너

네이티브 스크롤바를 숨기고 가로·세로 두 축에 플로팅 드래그 슬라이더를 그립니다.

## 사용 예시

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## 매개변수와 반환값

- `dom`: 외부에서 높이 또는 너비를 고정하는 호스트 노드
- axis: 스크롤 방향, `'v'`(세로) 또는 `'h'`(가로)
- `cls`：스타일 클래스 이름 추가
- `[inner, sync, unmount]` 반환: 콘텐츠 컨테이너, 크기 재계산 함수 및 해제 함수
