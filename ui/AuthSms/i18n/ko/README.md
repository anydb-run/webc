# 휴대폰 및 SMS 로그인 플러그인

[Auth](../Auth/)를 위한 독립형 휴대폰 채널 플러그인으로, 필요에 따라 SMS 로그인, 휴대폰 비밀번호 로그인, 인증번호 전송, 비밀번호 재설정 및 가입 콜백을 주입합니다.

## 사용법

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- 매개변수는 위치 순서로 전달합니다: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`
- 휴대폰 비밀번호 로그인과 SMS 로그인을 동시에 활성화하면, 상단 탭에서 필요에 따라 [DropChoice](../DropChoice/)를 동적으로 로드하여 하위 방식 전환을 제공합니다.
- 두 방식 중 하나만 활성화하면 `DropChoice`는 로드되지 않습니다.
- [InputPhone](../InputPhone/)은 휴대폰 폼을 열 때만 동적 `import`를 통해 필요에 따라 로드됩니다.
