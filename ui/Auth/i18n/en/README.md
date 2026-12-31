# Pluggable Login & Account Shell

`Auth` is responsible for orchestrating the login, registration, and password-reset modals and inline flows, and contains no concrete channel, third-party platform, or account-list implementations of its own. State management, broadcasting, and protocol constants reside in the pure script module [user](../user/), and specific capabilities are registered on demand via `use(...)`:

- [AuthAccount](../AuthAccount/): multi-account list, switching, logout, and removal
- [AuthMail](../AuthMail/): email/password login, registration, and password reset
- [AuthSms](../AuthSms/): phone-password login, SMS-verification-code login, registration, and password reset
- [AuthOauth](../AuthOauth/): third-party account OAuth login

## Loading and Switching

- When opened, read the account and load the interface in parallel. If an account snapshot already exists, proceed directly to the corresponding step. The account list reserves space based on the known row count and shares the same scroll height limit as the actual list.
- For the current step, load the tab bar, submenus, and input fields in parallel. Display a set of [horizontal skeletons](../Load/) based on the actual number of fields, and reserve space for the submit button. When switching login methods, the already-loaded tab bar remains operable; after leaving the step, ignore any late-arriving results.
- When third-party login is enabled, the authorization button and the login form are loaded in parallel. The form accepts input as soon as it is ready; if the authorization button fails to load, it can be retried independently. When third-party login is the only available option, it displays the loading indicator.
- Phone country codes, verification codes, and agreement content are loaded on demand. When repeatedly switching to an already-loaded login method, the cached data is reused directly.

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
