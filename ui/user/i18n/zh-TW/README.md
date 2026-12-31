# 登入狀態與外掛註冊

`user` 是無介面、無樣式的純腳本基礎設施，供 [Auth](../Auth/) 與各可插拔登入組件（[AuthMail](../AuthMail/)、[AuthSms](../AuthSms/)、[AuthOauth](../AuthOauth/)、[AuthAccount](../AuthAccount/)）共享帳號狀態、跨分頁廣播與協議常量。

## 全域狀態與會話介面

- `USER_ID`：目前登入使用者 ID，未登入時為 `0`
- `USER`：目前使用者列陣列 `[uid, name, state, via, account?, avatar?]`，未登入時為 `null`
- `USER_LI`：本機帳號清單快照
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`：綁定帳號後端介面
- `onAuth(renderUser, showError?)`：訂閱帳號變化，首次訂閱立即觸發查詢並回放最新快照
- `authRefresh()`：重新整理目前帳號快照並通知同源分頁
- `setBroadcast(name)`：啟用或關閉 `BroadcastChannel` 跨分頁失效通知
- `use(...plugin_li)`：依外掛 ID 註冊或替換外掛，回傳僅註銷自身那次註冊的清理函數
- `pluginLi()` / `onPlugin(fn)`：讀取或訂閱目前已註冊外掛清單
- `sessionNew(onState?)`：建立完全隔離的會話與外掛註冊實例，供演示與多實例場景使用

## 協議常量

所有狀態碼、模式編號與陣列下標常量統一從 `./ui/user/_.js` 匯入，採用純陣列元組通信，無物件介面：

- 結果與狀態：`NOT_REGISTERED`（-1）、`REJECTED`（0）、`ACCEPTED`（1）、`EXITED`（0）、`SIGNIN`（1）、`CURRENT`（2）
- 模式與外掛編號：`EMAIL`（1）、`SIGNUP`（2）、`RESET`（3）、`SMS`（4）、`PHONE`（5）、`PROVIDER`（6）、`MANAGE`（7）、`ACCOUNT`（8）
- 外掛類型：`PLUG_CHANNEL`（1）、`PLUG_OAUTH`（2）、`PLUG_ACCOUNT`（3）
- 帳號列下標：`U_ID`、`U_NAME`、`U_STATE`、`U_VIA`、`U_ACCOUNT`、`U_AVATAR`
