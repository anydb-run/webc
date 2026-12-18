# 유체 글래스 드롭다운 선택기

순수 함수로 커스텀한 프라즈 글래스 플로팅 드롭다운 선택 컨트롤로, 런타임 동적 옵션 텍스트 업데이트, 키보드 방향 키 전환, 외부 클릭 닫기 기능을 지원한다.

## 사용 예시

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  [
    ['bun', 'bun'],
    ['npx', 'npx'],
    ['deno', 'deno']
  ],
  'bun',
  (val) => console.log(val)
)
```

## 파라미터와 반환값

- `dom`: 마운트할 호스트 노드
- `opt_li`: 옵션 튜플 목록 `[[value, label, meta?], ...]`이며, `meta`는 오른쪽에 약화된 보조 텍스트(예: 편수)로, 고정폭 숫자를 사용합니다.
- `val`: 기본 선택값
- 옵션 노드는 `data-val`(값), `.OptTxt`(텍스트) 및 선택적 `.OptMeta`(보조 텍스트)를 포함하며, 복제 후 DOM 기준으로 재수화하기 용이합니다.
- `onChange(val)`: 옵션 변경 콜백
- `{ setVal, getVal, setOpts, unmount }` 반환: 값 설정, 값 조회, 옵션 동적 새로고침 및 언마운트 정리 함수
