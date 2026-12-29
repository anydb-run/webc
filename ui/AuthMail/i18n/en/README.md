# Email Login and Registration Plugin

A standalone email channel plugin for [Auth](../Auth/) that injects email password login, verification code sending, password reset, and registration callbacks as needed.

## Usage

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Parameters are passed positionally: `(login, send?, reset?, signup?)`.
- Omitting `send` or `signup` hides the registration entry; omitting `login`, `send`, or `reset` hides the password reset entry.
- The email input component [Input](../Input/) is loaded on demand via dynamic `import` only when the email form is opened.
- Calling `off()` unregisters the plugin at any time, and the Auth interface updates the navigation bar and the registration/reset entries in real time.
