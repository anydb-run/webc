# Enable site requests, CAPTCHA, and the login dialog all at once

Run `webc add api` to install the default configuration and dependencies. Call `init(url)` once before creating the application page. The required parameter is a full HTTP or HTTPS URL, which may include a path prefix.

```js
import { init as initApi } from './ui/api/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'

const offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offSite = initApi('https://api.example.com/v1')
```

`initApi(url)` binds the login and CAPTCHA popups by default and returns the sign-out function `offSite`. Account configuration can be omitted when using only HTTP, RPC, and graphical CAPTCHA.

## Data required from the backend

- `accountLi()` returns a list of accounts, with each row as `[uid, name, state, method, account?, avatar?]`. The fifth column is an email or phone number, while third-party accounts use the platform ID from the fourth column. The sixth column can optionally include an avatar URL.
- `loginEmail(email, password)`, other login methods, and `switchAccount(uid)` return `[uid, name]` on success. `signout(uid)`, `signoutAll()`, and `forget(uid)` return `ACCEPTED` (1) on success. See [Auth](https://webc.site/zh/ui/Auth) for complete examples and failure states.
- Graphical CAPTCHA challenges are fetched by default as binary data from `POST /captcha`. The answer is submitted with the original RPC, and the application reads the business result from that RPC itself. See [Captcha.hix](https://webc.site/zh/ui/Captcha.hix) for details.

## Modify a default configuration

- [net/default.js](https://webc.site/zh/ui/net) initializes the HTTP address and provides a transfer function that carries the current locale.
- [hix/default.js](https://webc.site/zh/ui/hix) makes RPC use the same address and transfer function; the batching threshold can be adjusted here.
- [Captcha.hix/default.js](https://webc.site/zh/ui/Captcha.hix) configures the challenge-fetching path and request method.
- [Auth.hix/default.js](https://webc.site/zh/ui/Auth.hix) binds the login dialog to the site-wide account configuration. The popup only appears after account management is initialized.

## Enable only some features

The following example uses HTTP, RPC, and CAPTCHA. Pick the `default.js` files for the modules you need; only one initialization method should be executed per site.

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  offSite = $un([offHttp, rpc(url, send), captcha()])
```

When switching sites, call `offSite()` to close the popup, cancel the queue, and release the current binding. Callbacks registered separately by the application are cleaned up by the application itself, e.g. by calling `offEmail()` and `offAccounts()`. Manual popups and network-triggered popups share [Box](https://webc.site/zh/ui/Box).
