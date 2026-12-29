# Phone & SMS Login Plugin

A standalone phone channel plugin for [Auth](../Auth/), injecting SMS login, phone password login, verification code sending, password reset, and signup callback on demand.

## Usage

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Parameters are passed by position: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- When both phone password login and SMS login are enabled, the top tabs will dynamically load [DropChoice](../DropChoice/) on demand for sub-method switching.
- When only one method is enabled, `DropChoice` will not be loaded.
- [InputPhone](../InputPhone/) is loaded on demand via dynamic `import` only when the phone form is opened.
