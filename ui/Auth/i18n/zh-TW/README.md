# 可插拔登入與帳號外殼

`Auth` 負責登入、註冊、重設密碼彈窗與內嵌流程編排，本身不包含任何具體渠道、第三方平台或帳號清單實作。狀態管理、廣播與協定常數位於純腳本模組 [user](../user/)，具體能力透過 `use(...)` 依需求註冊：

- [AuthAccount](../AuthAccount/)：多帳號清單、切換、登出與移除
- [AuthMail](../AuthMail/)：信箱密碼登入、註冊與重設密碼
- [AuthSms](../AuthSms/)：手機密碼登入、簡訊驗證碼登入、註冊與重設密碼
- [AuthOauth](../AuthOauth/)：第三方帳號授權登入

未註冊或未開啟對應步驟時，不會載入 `InputPhone`、`DropBar`、`DropChoice`、`ManageList`、`Pop`、`Scroll`、`Avatar`、`TabLine`、`InputCode` 與 `BoxMd`，載入過程中統一顯示 [Load](../Load/)。

## 基本用法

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

- 僅啟用單個登入方式（例如只註冊 `AuthMail`）時，頂部不顯示 `TabLine` 切換列。
- 註冊或重設密碼僅有一個可用渠道時，點擊後直接進入對應表單，略過渠道選擇頁；兩個及以上渠道時顯示動態選擇頁；無可用渠道時隱藏入口。
- 未註冊 `AuthAccount` 時，開啟後直接進入登入表單，不顯示返回帳號清單按鈕。
- 獨立隔離實例使用 `authBind()`，回傳 `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`。

## 演示與能力開關

演示頁提供「帳號管理」「信箱」「手機密碼」「簡訊」「第三方登入」五個開關，即時呼叫 `use(...)` 切換已註冊外掛，用於驗證導覽列、註冊/重設渠道選擇頁與帳號清單的變化。
