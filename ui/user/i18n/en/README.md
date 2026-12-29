# Login State & Plugin Registration

`user` is a headless, style-free, pure-script infrastructure shared by [Auth](../Auth/) and each pluggable login component ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)) for account state, cross-tab broadcast, and protocol constants.

## Global State & Session API

- `USER_ID`: ID of the currently logged-in user; `0` when not logged in
- `USER`: the current user row array `[uid, name, state, via, account?, avatar?]`; `null` when not logged in
- `USER_LI`: local snapshot of the account list
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: binds the account backend interfaces
- `onAuth(renderUser, showError?)`: subscribes to account changes; the first subscription triggers an immediate query and replays the latest snapshot
- `authRefresh()`: refreshes the current account snapshot and notifies same-origin tabs
- `setBroadcast(name)`: enables or disables cross-tab invalidation notifications via `BroadcastChannel`
- `use(...plugin_li)`: registers or replaces a plugin by its ID; returns a cleanup function that deregisters only that specific registration
- `pluginLi()` / `onPlugin(fn)`: reads or subscribes to the list of currently registered plugins
- `sessionNew(onState?)`: creates a fully isolated session and plugin registration instance, for demo and multi-instance use cases

## Protocol Constants

All status codes, mode numbers, and array index constants are imported uniformly from `./ui/user/_.js`. Communication uses plain array tuples only—no object interfaces:

- Results & status: `NOT_REGISTERED` (-1), `REJECTED` (0), `ACCEPTED` (1), `EXITED` (0), `SIGNIN` (1), `CURRENT` (2)
- Modes & plugin numbers: `EMAIL` (1), `SIGNUP` (2), `RESET` (3), `SMS` (4), `PHONE` (5), `PROVIDER` (6), `MANAGE` (7), `ACCOUNT` (8)
- Plugin types: `PLUG_CHANNEL` (1), `PLUG_OAUTH` (2), `PLUG_ACCOUNT` (3)
- User row indices: `U_ID`, `U_NAME`, `U_STATE`, `U_VIA`, `U_ACCOUNT`, `U_AVATAR`
