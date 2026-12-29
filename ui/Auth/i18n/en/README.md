# Pluggable Login & Account Shell

`Auth` is responsible for orchestrating the login, registration, and password-reset modals and inline flows, and contains no concrete channel, third-party platform, or account-list implementations of its own. State management, broadcasting, and protocol constants reside in the pure script module [user](../user/), and specific capabilities are registered on demand via `use(...)`:

- [AuthAccount](../AuthAccount/): multi-account list, switching, logout, and removal
- [AuthMail](../AuthMail/): email/password login, registration, and password reset
- [AuthSms](../AuthSms/): phone-password login, SMS-verification-code login, registration, and password reset
- [AuthOauth](../AuthOauth/): third-party account OAuth login

When the corresponding plugin is not registered or its step is not open, `InputPhone`, `DropBar`, `DropChoice`, `ManageList`, `Pop`, `Scroll`, `Avatar`, `TabLine`, `InputCode`, and `BoxMd` are not loaded; a [Load](../Load/) indicator is shown uniformly during the loading process.

## Basic Usage

```js
import { init, onAuth, use } from './ui/user/_.js'
import { authOpen } from './ui/Auth/_.js'
import authAccount from './ui/AuthAccount/_.js'
import authMail from './ui/AuthMail/_.js'

init(accountLi, switchAccount, signout, signoutAll, forget, settings, agreementUrl)
use(
  authAccount(),
  authMail(loginEmail, sendEmail, resetEmail, signupEmail)
)
const off = onAuth((uid, rows) => {
  console.log(uid, rows)
})
```

- When only a single login method is enabled (e.g., only `AuthMail` is registered), the `TabLine` switcher bar is not shown at the top.
- When only one channel is available for registration or password reset, clicking the entry leads directly to the corresponding form, skipping the channel-selection page. With two or more channels, a dynamic selection page is shown. When no channel is available, the entry is hidden.
- When `AuthAccount` is not registered, opening the shell goes directly to the login form without showing a back-to-account-list button.
- A standalone isolated instance uses `authBind()`, which returns `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`.

## Demo & Capability Toggles

The demo page provides five toggles — "Account Management," "Email," "Phone Password," "SMS," and "Third-Party Login" — that call `use(...)` in real time to switch registered plugins, so you can verify changes to the navigation bar, the registration/reset channel-selection page, and the account list.
