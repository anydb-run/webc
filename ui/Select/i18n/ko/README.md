# 유체 글래스 드롭다운 선택기

순수 함수로 커스텀한 프라즈 글래스 플로팅 드롭다운 선택 컨트롤로, 런타임 동적 옵션 텍스트 업데이트, 키보드 방향 키 전환, 외부 클릭 닫기 기능을 지원한다.

## 사용 예시

```js
const { setVal, getVal, setOpts, unmount } = Select(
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
- `{ setVal, getVal, setOpts, unmount }` 반환: 값 설정, 값 조회, 옵션 동적 새로고침 및 언마운트 정리 함수
