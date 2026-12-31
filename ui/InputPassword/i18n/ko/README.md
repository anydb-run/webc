# 비밀번호를 확인할 수 있는 입력창

`webc add InputPassword`를 실행하세요. 컴포넌트는 [Input](https://webc.site/zh/ui/Input)의 플로팅 레이블과 네이티브 입력창을 재사용합니다. 오른쪽의 눈 아이콘을 클릭하여 표시/숨김을 전환하며, 입력값과 커서 위치가 유지됩니다.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('새 비밀번호', '새 비밀번호를 입력하세요')
```

- `InputPassword(dom, value?, cls?)`는 기본적으로 비밀번호를 숨기며 초기값은 비어 있습니다. `cls`는 `Sm`, `Err` 등 [Input 스타일](https://webc.site/zh/ui/Input)을 지원합니다.
- 로그인 시 기본적으로 `current-password`를 사용합니다. 회원가입 또는 비밀번호 재설정 시 `input.autocomplete`를 `new-password`로 설정하세요.
- `init(label, hint?)`는 레이블과 포커스 힌트를 한 번에 업데이트하며, 힌트를 생략하면 기존 힌트가 제거됩니다. `$i18n` 콜백 내에서 호출할 수 있습니다. 보기 버튼의 스크린 리더 텍스트는 컴포넌트가 자체적으로 업데이트합니다.
- `input.disabled = true`로 설정하면 보기 버튼이 숨겨집니다. `unmount()`를 호출하면 비밀번호가 지워지고 노드와 리스너가 제거됩니다.
