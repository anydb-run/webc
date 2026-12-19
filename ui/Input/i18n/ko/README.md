# 플로팅 레이블 리퀴드 글래스 입력 필드

순수 CSS로 구현된 플로팅 레이블 입력 필드입니다. 입력이 없을 때 레이블은 중앙에 위치하여 플레이스홀더 역할을 하며, 포커스하거나 내용이 이미 있을 때 부드럽게 축소되어 상단 레이블로 이동합니다. 또한 경량 마운트 함수를 내보내어 언어 전환 시 입력 내용과 포커스를 유지한 채 레이블과 안내 문구를 즉시 새로고침할 수 있습니다.

## 연결 요점

마운트는 컨테이너만 필요합니다. 기본적으로 빈 텍스트 상자가 생성됩니다. `init(label, hint?)`는 플로팅 레이블과 포커스 툴팁을 한 번에 설정하며, 입력값, 필수 입력 여부 및 비활성화 상태는 네이티브 입력 상자를 통해 직접 제어합니다. 폼을 제거하기 전에 `unmount()`를 호출하세요.

비밀번호는 [InputPassword](https://webc.site/zh/ui/InputPassword)를, 인증 코드는 [InputCode](https://webc.site/zh/ui/InputCode)를 사용할 수 있습니다. 비밀번호 입력창과 기존 계정에 연결된 인증 코드 입력창은 모두 `[input, init, unmount]`를 반환합니다.

## 사용 예시

```js
const [in_email, initEmail, un_email] = Input(form, '', 'email'),
  [in_pass, initPass, un_pass] = InputPassword(form),
  [in_url, initUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    initEmail(email)
    initPass(pass, pass_hint(8))
    initUrl(verify_url)
  })
```

정적 HTML 페이지에서도 아래 구조를 직접 작성하여 순수 CSS 스타일을 그대로 재사용할 수 있습니다:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## 인터페이스 및 파라미터

- `Input(dom, val = '', type = 'text', cls = '')`: `dom`에 `<label class="Input">`를 마운트하고 `[ipt, init, unmount]`를 반환합니다.
- `ipt`: 네이티브 `<input>` 요소로, `.value`를 직접 읽고 쓰거나 `.disabled = true`로 설정할 수 있습니다
- `init(label, hint?)`는 입력 내용과 포커스를 유지한 채 텍스트를 즉시 업데이트합니다. 툴팁을 생략하면 기존 툴팁을 지우되, CSS 상태 전환에 필요한 공백은 유지합니다.
- `unmount()`: 노드를 언마운트하고 관련 리소스를 정리합니다

## 스타일 클래스 및 상태 설명

- `.Input`: 기본 높이 `52px`의 리퀴드 글래스 플로팅 입력 필드로, RTL 로직 기반 위치 지정 및 호버/포커스 글로우 효과를 지원합니다
- `.Input.Sm`: 높이 `42px`에 모서리 반경 `10px`의 컴팩트 버전으로, 툴바나 조합된 폼 행에 적합합니다
- `.Input.Mono`: 입력 내용에 고정폭 글꼴 `--font-mono`를 적용하고, 레이블은 일반 산세리프 글꼴을 유지합니다
- `.Input.Err`: 오류 검증 상태로, 테두리, 포커스 글로우, 커서 및 플로팅 레이블이 경고 색상인 빨간색으로 일괄 변경됩니다
- `input:disabled`: 비활성화 시 반투명한 회색 배경과 비활성화 커서가 자동으로 적용됩니다

## 조합 입력창

- `.InputStack`은 폼 컨트롤을 세로로 정렬하여 오류 메시지가 해당 입력창 바로 뒤에 나타나도록 합니다. `--input-gap`으로 간격을 조절할 수 있습니다.
- `.InputRow`는 입력창을 국가 코드 선택기, 인증 코드 버튼 등 다른 컨트롤과 나란히 표시하며, 입력창이 나머지 너비를 차지하도록 합니다.
- `Input/action.js`에서 `inputAction`을 기본으로 가져와 [Btn](https://webc.site/zh/ui/Btn)과 함께 사용할 수 있습니다. `inputAction(dom, icon, value?, type?, cls?)`는 `{ input, init, row, button, unmount }`를 반환합니다. 버튼에 아이콘 클래스명을 전달하고, 버튼의 접근성 이름과 클릭 동작을 설정하세요. 비밀번호 표시 토글과 날짜 선택기도 이 구조를 공유합니다.
- 조합 행에 `.InputGroup`을 추가하면 오류 메시지가 행 전체 아래에 표시됩니다. 국가 코드, 인증 코드 버튼, 비밀번호 표시 토글은 원래 위치에 유지됩니다.

## 오류 메시지

입력 시 기존 메시지를 숨깁니다. 이미 입력된 내용은 포커스를 잃었을 때 형식을 검사하며, 빈 필수 입력 항목은 제출하거나 `reportValidity()`를 호출할 때 메시지를 표시합니다. 여러 필드에서 동시에 오류가 발생하면 포커스는 첫 번째 오류 필드로 돌아갑니다. 메시지는 `aria-errormessage`를 통해 입력창에 연결되며, 기존 `aria-describedby`는 유지됩니다.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? '사용자명에 @를 포함할 수 없습니다' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('사용자명')
inputRequired(name)
```

- `inputRequired(input)`는 필수 입력을 설정합니다. 일반 텍스트 상자는 사용자 정의 형식이 없는 경우 공백만 입력하는 것도 차단합니다. 비밀번호는 사용자가 입력한 공백을 유지합니다.
- `inputValidity(input, message, show?)`는 즉시 네이티브 유효성 검사를 업데이트하고 현재 표시 중인 메시지를 반환합니다. 입력 중에는 `false`를 전달하여 표시를 지연시키고, 잘못된 파일 선택 등 즉시 메시지가 필요한 상황에서는 `true`를 전달하세요. 언어를 전환할 때는 세 번째 파라미터를 생략하여 표시 상태를 유지합니다. 빈 문자열은 사용자 정의 오류를 지우지만, 네이티브 필수 입력 및 형식 검사는 계속 적용됩니다.
- `Input`은 메시지를 자동으로 바인딩합니다. 독립적인 네이티브 컨트롤은 마운트 후 `const unbind = inputFeedback(input)`를 호출할 수 있습니다(예: 프로필 사진 파일 선택기). 제거하기 전에 `unbind()`를 호출하세요.
- 여러 필드의 결과로 결정되는 폼 수준의 메시지 노드는 `errorBox('EditError')`로 생성할 수 있습니다. 폼이 실패 시 텍스트를 작성하고, 다시 입력하거나 재시도하면 내용을 지웁니다. 네트워크 오류나 저장 실패는 필드의 네이티브 유효성 상태에 영향을 주지 않습니다.
