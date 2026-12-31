# 로컬 스토리지와 페이지 상태의 양방향 바인딩

브라우저에서 키 이름으로 문자열을 바인딩합니다. [store](https://webc.site/zh/ui/store)를 활용해 localStorage를 읽고 쓰고, [rx](https://webc.site/zh/ui/rx)로 동일 페이지 인스턴스를 동기화하며, [dom](https://webc.site/zh/ui/dom)으로 탭 간 storage 리스닝을 공유합니다.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)`에 비어 있지 않은 키 이름과 업데이트 함수를 전달합니다. 최초 바인딩 시 즉시 `apply(value)`를 호출합니다. 기록이 없거나 스토리지 사용 불가 시 빈 문자열을 전달합니다.
- `save(value)`로 문자열을 작성하고 동일 이름의 다른 바인딩에 알림을 보냅니다. 호출 측에는 다시 쓰지 않습니다. 값이 중복되면 알림을 보내지 않습니다. 탭 간 수정 또는 기록 삭제 시 해당 키를 다시 읽어옵니다.
- 필드별로 다른 키 이름을 사용합니다. 스토리지 사용 불가 시에도 현재 페이지의 마운트된 인스턴스를 동기화할 수 있습니다.
- `unbind()`로 바인딩을 해제하고 이번 호출에서 반환된 쓰기 함수를 비활성화합니다. 반복 호출할 수 있습니다.
