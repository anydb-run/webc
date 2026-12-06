# 경량 네이티브 드롭다운 선택기

투명한 네이티브 `select` 위에 중립적인 글래스 질감 레이블을 겹쳐 만든 경량 드롭다운 컨트롤로, 데스크톱과 모바일의 네이티브 팝업 경험을 모두 고려했습니다.

## 사용 예시

```js
const [setVal, getVal, unmount] = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## 파라미터와 반환값

- `dom`: 마운트할 호스트 노드
- `opt_li`: 옵션 목록으로, 문자열 배열 또는 `[value, label]` 2차원 배열을 지원합니다
- `val`: 기본 선택값
- `onChange(val)`: 옵션 변경 콜백
- 반환값 `[setVal, getVal, unmount]`: 값 설정, 값 조회 및 언마운트 정리 함수
