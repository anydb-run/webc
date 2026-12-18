# Login, Registration & Multi-Account Switching

Run `webc add Auth`, and run `webc add UserConf` if you need the built-in settings page. First bind the account management interface, then choose which sign-in methods to enable. Email, phone password, SMS, and third-party authorization can all be enabled independently.

Account status can be subscribed to independently. The form and account list are loaded only when the login dialog is opened or the embedded view is mounted; show `Load` while waiting. After the modal is closed, late-arriving modules will not be mounted.

## Initialize account management

The first five parameters of `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` are functions provided by the application. In the example, `initSettings` is the `init` of [UserConf](https://webc.site/zh/ui/UserConf). The sixth parameter is the settings page mount function; omit it to hide the settings entry. The seventh parameter is the URL of the user agreement Markdown. If only the agreement is needed, pass `undefined` as the sixth argument.

```js
const settings = initSettings(loadProfile).push(nameField(rename)),
  offAccounts = init(
    accountLi,
    switchAccount,
    signout,
    signoutAll,
    forget,
    settings,
    '/legal/$LANG/terms.md'
  ),
  offEmail = setEmail(loginEmail),
  offWatch = onAuth(renderUser, showError),
  user = await authOpen()

if (user) {
  const [, name] = user
  showName(name)
}
```

## Account Settings

Both the current account and other signed-in accounts can show “Settings” in their action menus. Clicking it opens the selected account's profile in the same overlay while preserving the current login identity. The top-left corner returns to the list, and the close button at the bottom ends the modal. Signed-out accounts have no settings entry.

`settings(dom, uid, refresh, onBack)` mounts by user ID and returns an unmount function. A custom settings page calls `onBack()` to return to the account list. After the profile is saved successfully, call `refresh()` to update the account list. Using [UserConf](https://webc.site/zh/ui/UserConf) lets you append, in order, an avatar, username, multiple email addresses, multiple phone numbers, a password, and custom fields. The demo uses verification code `123456`, and the original password is `demo`. Changes are kept only on the current page.

## What a Successful Login Returns

After a successful login via email and password, phone and password, SMS verification code, or a third-party provider, `[uid, name]` is returned. Registering and signing in, as well as switching accounts, also return these two values. `uid` is a positive integer user ID assigned by the server; `name` is the nickname string. The UI displays the nickname, while account operations always use `uid`.

- `loginEmail(email, password)` returns `[1, 'Mira']` on success.
- When `loginPhone(phone, password)` and `loginSms(phone, code)` log in to the same account, both return `[4, 'Noah']`.
- When `authorize(type_id, uid)` succeeds via WeChat authorization, for example, it returns `[1042, '林夏']`.

The above are demonstration values. All backend callbacks can return the result directly or return a Promise that resolves to that result. After a successful login, the server should have established a session; the next `accountLi()` query will read the same `uid` and `name`, and the row's state will be `CURRENT`.

## What the Account List Returns

`accountLi()` returns an array of account rows, each formatted as `[uid, name, state, method, account?, avatar?]`. Returns `[]` when no records exist. Throws an error on query failure; the UI provides a retry option.

```js
const rows = [
  [1042, 'Lin Xia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` and `name` are consistent with the login result. One row per user. When the same phone number switches from password to SMS login, the `method` of the existing row is updated.
- `state` indicates the account status. `CURRENT` (2) is the current account, `SIGNIN` (1) is another signed-in account, and `EXITED` (0) is a signed-out account. At most one row can be the current account.
- `method` is the numeric code for the login method: `EMAIL` (1) for email, `PHONE` (5) for phone password, and `SMS` (4) for SMS. For third-party logins, use the platform ID from `setProvider` directly.
- `account` is the email or phone number string, used for list display and pre-filling on re-login. Phone numbers preserve the area code and leading zeros. When the account matches the nickname, only one is displayed.
- `avatar` is an optional [avatar](https://webc.site/zh/ui/Avatar) image URL. For third-party accounts with an avatar, leave the fifth column as an empty string; without an avatar, the row can end at the fourth column. If no URL is provided or the image fails to load, no avatar, first character of the nickname, or placeholder image is shown. The avatar sits at the end of the row; avatars of logged-out accounts appear in gray.

For example, in `[1042, 'Lin Xia', CURRENT, 15]`, `1042` identifies the user and `15` identifies WeChat. The backend returns only the platform ID; both the list and the login button share the platform name defined in `setProvider`, displayed as "WeChat" in Chinese and "WeChat" in English. The UI does not display the user ID or platform ID.

## Switching, Signing Out, and Removing

- `switchAccount(uid)` switches to a signed-in account or enters the current account; on success, it returns `[uid, name]`.
- `signout(uid)` signs out a single account. On success, it returns `ACCEPTED`, keeps the row, and sets its state to `EXITED`.
- `signoutAll()` signs out all accounts on this device. On success, it returns `ACCEPTED` and retains all records.
- `forget(uid)` removes the display record of a signed-out account from the local list on the server side. On success, it returns `ACCEPTED`. The user can still log back in.

`ACCEPTED` has the value `1`. When the above operations are rejected, `REJECTED` (0) is returned; on request exceptions, an error is thrown. During the operation, the button displays a [Load](https://webc.site/zh/ui/Load) animation in place. After success, the list is re-queried; on failure, a retry is allowed.

Closing the popup only ends the UI wait. Already submitted login, registration, password reset, switch, sign-out, and removal operations will continue to execute. After a successful session change, Auth refreshes the account list that is still subscribed to and notifies other tabs. Only the `send` callback for sending verification codes receives an `AbortSignal`.

## Enable login methods as needed

Each channel is configured once. A failed login verification returns `REJECTED` (0); an unregistered account returns `NOT_REGISTERED` (-1); request exceptions throw an error. All constants are imported from `./ui/Auth/_.js`.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` enables email and password login.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` configures both SMS and phone password login in one call.
- To use phone password only, call `setSms(undefined, loginPhone)`. To use SMS only, call `setSms(loginSms, undefined, sendSms)`. The login page uses [TabLine](https://webc.site/zh/ui/TabLine) to switch between channels. When both phone login methods are enabled, switch via the [DropChoice](https://webc.site/zh/ui/DropChoice) next to "Phone Login". The title remains unchanged, and the arrow indicates the current method. The phone number is preserved; the password and verification code are cleared.
- Reconfiguring replaces the entire channel. Call `offEmail()`, `offSms()`, or `offProvider()` to unregister the entire set of callbacks for email, SMS, or providers, respectively.

## Phone country codes

Phone password login, SMS login, registration, and password reset all share [InputPhone](https://webc.site/zh/ui/InputPhone). You can filter by entering a country code, region name, or two-digit region code, or paste a full number into the phone field. The entered number and country code are retained when switching login methods or UI language.

Auth calls `setName('auth')` to store the most recently entered phone number, country code, and region in the local `webc:phone:auth` entry of localStorage. It syncs across same-origin tabs; passwords and verification codes are not stored. When logging back into a specific account, that account's data is prefilled first. If no record exists, the default country code is inferred from the current UI language. Clearing the phone number retains the country code. Others on a shared device can also see the saved number.

All phone callbacks receive strings that include a plus sign and country code. For example, selecting +86 and entering `13800000000`, the system calls `sendSms(SMS, '+8613800000000', signal)` to send and `loginSms('+8613800000000', '123456')` to verify. The account list also reprefills numbers in this format. Switching country codes clears the verification code; switching back to the original number resumes the previous resend countdown.

## Register and reset passwords

Email and phone channels share the following callback format. `account` is the email or phone number for the current channel, and `code` is the verification code string with leading zeros preserved. A failed verification returns `REJECTED`; request exceptions throw an error.

- `send(kind, account, signal)` returns the number of seconds until the next send is allowed on success. The demo defaults to `60`; in production, use the server-returned value. `kind` is `SMS` (4) for SMS login, `SIGNUP` (2) for registration, or `RESET` (3) for password reset. [InputCode](https://webc.site/zh/ui/InputCode) tracks timers separately by purpose, channel, and account, and disables the send button during sending and the countdown.
- `reset(account, newPassword, code)` returns `ACCEPTED` on success. This channel requires both code sending and password login to be configured. After success, the user is returned to the password login page for that channel.
- `signup(account, name, password, code)` registers and signs in; on success, it returns `[uid, name]`. This channel requires code sending to be configured. When login returns `NOT_REGISTERED`, the registration flow can be entered. To enable registration only, call `setEmail(loginEmail, send, undefined, signup)`.
- When clicking Register or Reset Password, the entry point is determined by the channels available for the current operation. If both are supported, the user first selects a phone number or email. If only one is available, the fields are filled directly. If no channels are available, the entry point is hidden. After returning to the selection page, the email and phone number are retained separately. The password field reuses [InputPassword](https://webc.site/zh/ui/InputPassword).
- When `agreementUrl` is provided, "User Agreement" is displayed below the Register button. Clicking it opens the document via [BoxMd](https://webc.site/zh/ui/BoxMd), with `$LANG` in the URL replaced by the current language. After closing the agreement, the original form and verification code countdown are preserved. If the URL is omitted, the entire line is hidden.

## Third-party login

`setProvider(authorize, provider_li)` displays platforms in list order. The authorization callback is `authorize(type_id, uid)`.

- When a platform button is clicked, `uid` is `0`. When re-authorizing from a signed-out account, pass the numeric user ID from that line to distinguish multiple accounts on the same platform.
- Successful authorization returns `[uid, name]`. For example, after user "Lin Xia" logs in via WeChat, the primary line displays "Lin Xia" and the secondary line displays "WeChat".
- If the user cancels authorization, simply `return` or return `null`. The popup retains the original page, filled-in content, and prompts, allowing the user to try again. Only an explicit return of `NOT_REGISTERED` triggers the registration flow per configuration.
- Platform type IDs must match the `method` in server-side account records. Use positive integers that are unique and avoid `1` through `5`.

```js
const offProvider = setProvider(authorize, [
  ['Company Account', 'CompanyLogin', 21],
  ['Partner', 'PartnerLogin', 22]
])
```

Each row is in the format `[Display Name, CSS Class Name, Type ID]`. Icons use SVG background images. The same class name is applied to both the inline button in [DropBar](https://webc.site/zh/ui/DropBar) and the pop-up panel in [DropGrid](https://webc.site/zh/ui/DropGrid).

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/providers.js` provides a sample list of nine platforms and imports the accompanying styles. You can select, sort, and modify the type IDs based on your business needs. For full customization, simply import `setProvider` and supply your own styles.

## Sessions and Synchronization

- `onAuth(renderUser, showError?)` queries the account on initial subscription, then passes the current user ID and list to `renderUser(uid, rows)`. When no current account exists, the ID is `0`. On query failure, only `showError(error)` is invoked. Neither callback is required to return a value.
- `setBroadcast('app:auth')` enables same-origin tab synchronization. The channel only sends refresh notifications; each page queries its account independently. After the application modifies the session elsewhere, call `await authRefresh()`. It awaits the completion of this refresh; the list is delivered via `onAuth`.
- `init`, `onAuth`, and each `setXxx` return an independent cleanup function. Call `offWatch()` to unsubscribe when leaving a page. Call `offAccounts()`, `offEmail()`, etc. to release configurations when switching applications.
- When you need an isolated login instance, use the named export `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')`. `methods(channel)` returns the callback array for that channel, `providerLi()` returns `[authorization function, platform list]`, `renderAvatar` renders the account avatar, and `phone_name` is the draft name for the phone number. It returns `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]` for an independent instance. The module's default export shares the application-level instance with `setEmail`, `setSms`, and `setProvider`.

## Popups and Embedded Components

`authOpen(dom?)` is already bound to [Box](https://webc.site/zh/ui/Box) and mounts to the page root node by default. Returns `[uid, name]` on successful login or switch; returns `false` on close, cancel, or before initialization. Focus is restored after closing. The popup must be manually closed on page unload. Call `const [result, close] = authDialog(dom)` and use `await result` to get the same result.

For embedded use, use the default export `Auth`. Call `const unmount = Auth(dom, onDone)` to mount. On success, the optional callback `onDone([uid, name])` is executed. Call `unmount()` when leaving the page.

## Auto-Prompting When a Request Requires Authentication

Run `webc add api` and execute [init(url)](https://webc.site/zh/ui/api) at the application entry point. The default configuration handles `NeedSignin` via [Auth.hix](https://webc.site/zh/ui/Auth.hix). Concurrent requests share a single popup, and each request retains its original error. After login, the business logic decides whether to retry. No RPC configuration is needed when using only the standalone login dialog.

When binding the generated login RPC to the account endpoint, preserve the original return value. The login endpoint should allow guest calls.

```js
setEmail(loginRpc)
```

## Demo Accounts & Passwords

The demo does not connect to any real service—do not enter real passwords. Click "Reset Demo" to restore the initial accounts.

- Mira · `mira@example.com` · Password `demo` · Current account
- Kai · `kai@example.com` · Password `demo` · Logged in — click to switch
- Alex · `demo@example.com` · Password `demo` · Logged out — click to sign back in
- On the email login page, enter `new@example.com` and any demo password, then select "Register via email" after submission. The email is pre-filled; you set your own nickname and password. For phone login, select +86 and enter `13800000000` with the password `demo`; you can also switch to SMS login. The demo verification code for registration, password reset, and SMS login is `123456`. During sending, only a loading animation is shown; the send button is disabled while sending and throughout the 60-second resend countdown. After a successful send, the button displays "Verification code sent" with the remaining seconds, and the input field remains available.
- Third-party account login is available via Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab, and Facebook. Click the dropdown arrow to explore more login options. The WeChat demo user is "Lin Xia". Switching languages only changes the platform display names. All authorizations are simulated locally.

## Multi-tab Synchronization

Open two demo pages in the same browser, each showing the account list. Switch to Kai on the first page—the current account on the second page will sync to the top. Try signing out or removing an account. In-progress login and registration forms will retain their input.

The demo uses same-origin localStorage to simulate a backend. The account list shares only numeric IDs, login status, and login methods. Phone numbers are stored separately in `webc:phone:auth-demo`; clicking "Reset demo" clears this data. Nicknames and passwords are kept in the current page's memory only; other pages display self-created accounts as "Demo user". For production use, configure the broadcast channel with `setBroadcast`.

## Login & Account Management

- The current account is always listed first. Click an account row or the right arrow to open that account. Click a signed-out account to sign in again.
- On desktop, hovering over or keyboard-focusing an account row shows the action buttons in place of the avatar. On touch devices, the action buttons are always visible. Click the dropdown triangle to the right of an account and select "Log out" to exit that account. Click the trash icon to remove the display record of a logged-out account.
- "Sign Out All" at the bottom right of the list signs out every account on this device while retaining their records. After signing out all, only "Add Account" is displayed.
- When there are many accounts, the list takes up no more than 40% of the viewport height, and you can browse it using the mouse wheel, touch gestures, or by dragging the scrollbar.
- Click "Add Account" on the left to open the login form, then click the back arrow in the top-left corner to return to the account list. When there are two options for registration or password reset, the form's back arrow first returns to the selection page and then to the original login method. After switching from SMS login to registration, the phone number is retained and the verification code is cleared upon returning.
- Third-party login buttons are arranged in a row based on available width. When space is limited, click "More login methods" to expand an icon panel, select a platform with the arrow keys, and press Enter to sign in.
- Email and phone login can be switched. Switching retains the email or phone number while clearing the password and verification code. After a successful password reset, the user is returned to the password login screen for the corresponding channel.
