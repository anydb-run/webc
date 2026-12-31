# 이메일 로그인 및 회원가입 플러그인

[Auth](../Auth/)를 기반으로 하는 독립적인 이메일 채널 플러그인으로, 필요에 따라 이메일 비밀번호 로그인, 인증 코드 발송, 비밀번호 재설정 및 회원가입 콜백을 주입합니다.

## 사용법

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- 인수는 위치 순서대로 전달합니다: `(login, send?, reset?, signup?)`.
- `send` 또는 `signup`을 생략하면 회원가입 항목이 숨겨지고, `login`, `send` 또는 `reset`을 생략하면 비밀번호 재설정 항목이 숨겨집니다.
- 이메일 입력창 컴포넌트 [Input](../Input/)은 이메일 폼이 열릴 때만 동적 `import`를 통해 필요에 따라 로드됩니다.
- `off()`를 호출하면 언제든지 해당 플러그인을 취소할 수 있으며, Auth 인터페이스의 탐색 바와 회원가입/비밀번호 재설정 항목이 실시간으로 업데이트됩니다.
