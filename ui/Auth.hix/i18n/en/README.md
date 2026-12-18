# Auto-Open Login Dialog When RPC Requires Authentication

Run `webc add Auth.hix` to install [Auth](https://webc.site/zh/ui/Auth) and the RPC adapter. If [api's init(url)](https://webc.site/zh/ui/api) has already been called site-wide, you only need to initialize account management and select a login method; there is no need to bind the dialog again.

## Standalone Integration

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Return values of the account interface

The adapter directly uses the [Auth account interface](https://webc.site/zh/ui/Auth). When integrating the generated RPC, the following are the results after each function succeeds.

- `accountLi()` returns an array of the form `[uid, name, state, method, account?, avatar?]`; an empty list returns `[]`. For third-party accounts, `method` is the platform ID; the platform name is translated on the frontend. The optional `avatar` is the avatar URL.
- `loginEmail(email, password)` and `switchAccount(uid)` return `[uid, name]`. Phone password, SMS, and third-party login also use this format.
- `signout(uid)`, `signoutAll()`, and `forget(uid)` return `ACCEPTED` (1). If the operation is rejected, they return `REJECTED` (0); if the account is not registered during login, they return `NOT_REGISTERED` (-1). Request exceptions are thrown directly.

## Login dialog and original request

- `authHix()` binds `authDialog` to the RPC. To customize the dialog, call `init(dialog)`; both methods return an unregister function.
- `dialog()` returns `[result, close]`. When login succeeds, `await result` yields `[uid, name]`; when closed, it yields `false`. `close()` only closes the UI; a submitted login continues to execute.
- When `NeedSignin` is received, concurrent requests share a single dialog. Each request still fails with its original status; after a successful login, the business logic decides whether to retry. No dialog is shown if account management has not been initialized.
- When switching sites, call `offDialog()` to close the dialog and unregister the binding, then call `offEmail()`, `offAccounts()`, and `offRpc()` to clean up the remaining configuration.
