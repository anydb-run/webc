# RPC 需要登入時自動開啟登入視窗

執行 `webc add Auth.hix` 安裝 [Auth](https://webc.site/zh/ui/Auth) 和 RPC 適配器。全站已呼叫 [api 的 init(url)](https://webc.site/zh/ui/api) 時，只需初始化帳號管理並選擇登入方式，無須重複綁定彈窗。

## 單獨接入

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## 帳號介面的返回值

適配器直接使用 [Auth 的帳號介面](https://webc.site/zh/ui/Auth)。接入生成的 RPC 時，以下是各函數成功後的結果。

- `accountLi()` 返回 `[uid, name, state, method, account?, avatar?]` 組成的陣列，空列表返回 `[]`。第三方帳號的 `method` 是平台 ID，平台名稱由前端翻譯。可選的 `avatar` 是頭像位址。
- `loginEmail(email, password)` 和 `switchAccount(uid)` 返回 `[uid, name]`。手機密碼、簡訊和第三方登入也使用這個格式。
- `signout(uid)`、`signoutAll()` 和 `forget(uid)` 返回 `ACCEPTED`（1）。操作被拒絕返回 `REJECTED`（0），登入時帳號未註冊返回 `NOT_REGISTERED`（-1）。請求異常直接丟出。

## 登入彈窗與原始請求

- `authHix()` 將 `authDialog` 綁定到 RPC。自訂彈窗時呼叫 `init(dialog)`，兩種方式都返回反註冊函數。
- `dialog()` 返回 `[result, close]`。登入成功時 `await result` 得到 `[uid, name]`，關閉時得到 `false`。`close()` 只關閉介面，已提交的登入繼續執行。
- 收到 `NeedSignin` 時，併發請求共用一個彈窗。每個請求仍以原狀態失敗，登入成功後由業務決定是否重試。未初始化帳號管理時不彈窗。
- 切換站台時呼叫 `offDialog()` 關閉彈窗並解除綁定，再呼叫 `offEmail()`、`offAccounts()` 和 `offRpc()` 釋放其他設定。
