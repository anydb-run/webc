# 원본 행에서 편집한 후 저장

왼쪽에 필드 이름과 현재 값이 표시됩니다. 값이 비어 있으면 필드 이름만 표시됩니다. 연필 아이콘을 클릭하여 폼을 펼치고, Enter 키를 눌러 저장하거나 Esc 키를 눌러 취소할 수 있습니다. 필드 유효성 검사는 [Input](https://webc.site/zh/ui/Input)에서 처리합니다. 제출이 거부되거나 요청에 예외가 발생하면 작업 버튼 위에 메시지가 표시되며, 다시 시도할 수 있도록 임시 저장된 내용은 유지됩니다.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('도시')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('현재 도시', '도시명을 입력하세요')
```

- `EditRow(dom, value, editor, onSaved?, render?)`는 현재 문자열과 편집기를 받습니다. 기본적으로 텍스트로 표시되며, `render(dom, value)`를 통해 아바타 등의 콘텐츠를 표시할 수도 있고, 선택적으로 정리 함수를 반환할 수 있습니다.
- `editor(form, value)`는 `[첫 번째 입력 필드, submit, unmount]`를 반환합니다. 제출 시 `submit()`이 호출되며, 성공하면 새로운 표시 문자열을 반환하고, 거부되면 `null`을 반환하며, 예외 발생 시에는 직접 throw합니다. 비동기 제출을 지원하며, 실패 시 입력 내용은 유지됩니다.
- `init(title, invalid?, action?)`는 필드 이름, 거부 메시지 및 아이콘 툴팁을 업데이트하며, 편집 중인 내용은 유지됩니다. 외부 버튼에서도 `start(button)`를 호출하여 편집을 시작할 수 있습니다.
- 성공하면 `onSaved(value)`가 호출됩니다. `unmount()`를 호출하면 폼과 표시 내용이 정리되지만, 이미 제출된 저장은 여전히 호출자에게 알림이 전송됩니다.

## 표시 행과 폼을 단독으로 사용하는 경우

- `editLine(dom, onEdit, pos?)`는 표시 행을 반환합니다. `init(title, value, action)`를 호출하여 문구를 업데이트할 수 있습니다. 왼쪽의 `leading`에는 아바타를 연결할 수 있으며, `current`에는 현재 값이 표시됩니다. 연필 아이콘은 [Pop](https://webc.site/zh/ui/Pop)을 사용하여 작업 툴팁을 표시하며, 위치는 기본적으로 왼쪽입니다. 연필 아이콘을 클릭하면 `onEdit`이 호출되고, 페이지를 떠나면 `unmount()`가 호출됩니다.
- `editForm(dom, editor, value, onSaved, onCancel)`은 지정된 컨테이너에 폼을 마운트하고 `[init, unmount]`를 반환합니다. `init(invalid)`를 호출하여 거부 메시지를 설정할 수 있습니다. 편집기는 세 번째 매개변수로 저장 버튼을 받을 수 있으며, 콘텐츠가 준비되기 전에는 `disabled`를 설정할 수 있습니다.
- 한 줄의 짧은 텍스트만 수정할 경우, [InlineEdit](https://webc.site/zh/ui/InlineEdit)을 직접 사용할 수 있습니다.
