# 유체 글래스 드롭다운 선택기

순수 함수로 커스텀한 프라즈 글래스 플로팅 드롭다운 선택 컨트롤로, 런타임 동적 옵션 텍스트 업데이트, 키보드 방향 키 전환, 외부 클릭 닫기 기능을 지원한다.

## 연결 요점

`[value, label, meta?]`로 항목 하나를 나타냅니다. 사용자가 선택하면 `onChange(value)`가 트리거됩니다. 프로그램이 `setVal(value)`를 호출하면 기본적으로 조용히 업데이트되며, 동기화 알림이 필요한 경우 `setVal(value, true)`로 전달합니다. `init(opt_li, val?)`는 옵션과 선택된 값을 동기화하여 업데이트하며, 값이 생략되면 여전히 유효한 선택을 유지하고 그렇지 않으면 첫 번째 항목을 선택합니다. 언마운트 시에는 `unmount()`를 호출합니다.

## 사용 예시

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## 파라미터와 반환값

- `dom`: 마운트할 호스트 노드
- `opt_li`: 옵션 튜플 목록 `[[value, label, meta?], ...]`이며, `meta`는 오른쪽에 약화된 보조 텍스트(예: 편수)로, 고정폭 숫자를 사용합니다.
- `val`: 기본 선택값
- 옵션 노드는 `data-val`(값), `.OptTxt`(텍스트) 및 선택적 `.OptMeta`(보조 텍스트)를 포함하며, 복제 후 DOM 기준으로 재수화하기 용이합니다.
- `onChange(val)`: 옵션 변경 콜백
- `Select(dom, onChange?)`는 `{ init, setVal, getVal, unmount }`를 반환합니다. `getVal()`은 현재 값을 읽어오며, `init`은 `onChange`를 트리거하지 않습니다.
