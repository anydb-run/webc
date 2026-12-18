# 플로팅 레이블 리퀴드 글래스 입력 필드

순수 CSS로 구현된 플로팅 레이블 입력 필드입니다. 입력이 없을 때 레이블은 중앙에 위치하여 플레이스홀더 역할을 하며, 포커스하거나 내용이 이미 있을 때 부드럽게 축소되어 상단 레이블로 이동합니다. 또한 경량 마운트 함수를 내보내어 언어 전환 시 입력 내용과 포커스를 유지한 채 레이블과 안내 문구를 즉시 새로고침할 수 있습니다.

## 사용 예시

```js
const [in_email, setEmail, un_email] = Input(form, '', 'email'),
  [in_pass, setPass, un_pass] = Input(form, '', 'password'),
  [in_url, setUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    setEmail(email)
    setPass(pass, pass_hint(8))
    setUrl(verify_url)
  })
```

정적 HTML 페이지에서도 아래 구조를 직접 작성하여 순수 CSS 스타일을 그대로 재사용할 수 있습니다:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## 인터페이스 및 파라미터

- `Input(dom, val = '', type = 'text', cls = '')`: `dom`에 `<label class="Input">`을 마운트하고 `[ipt, set, unmount]`를 반환합니다
- `ipt`: 네이티브 `<input>` 요소로, `.value`를 직접 읽고 쓰거나 `.disabled = true`로 설정할 수 있습니다
- `set(label, hint?)`: 플로팅 레이블 텍스트를 즉시 업데이트합니다. `hint`를 전달하면 포커스 시 보조 안내 문구도 함께 업데이트됩니다(전달되지 않거나 빈 값이면 CSS 상태 전환을 위해 자동으로 `' '`를 유지)
- `unmount()`: 노드를 언마운트하고 관련 리소스를 정리합니다

## 스타일 클래스 및 상태 설명

- `.Input`: 기본 높이 `52px`의 리퀴드 글래스 플로팅 입력 필드로, RTL 로직 기반 위치 지정 및 호버/포커스 글로우 효과를 지원합니다
- `.Input.Sm`: 높이 `42px`에 모서리 반경 `10px`의 컴팩트 버전으로, 툴바나 조합된 폼 행에 적합합니다
- `.Input.Mono`: 입력 내용에 고정폭 글꼴 `--font-mono`를 적용하고, 레이블은 일반 산세리프 글꼴을 유지합니다
- `.Input.Err`: 오류 검증 상태로, 테두리, 포커스 글로우, 커서 및 플로팅 레이블이 경고 색상인 빨간색으로 일괄 변경됩니다
- `input:disabled`: 비활성화 시 반투명한 회색 배경과 비활성화 커서가 자동으로 적용됩니다
