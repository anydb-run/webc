# 電子郵件登入與註冊外掛

針對 [Auth](../Auth/) 的獨立電子郵件通道外掛，可根據需要注入電子郵件密碼登入、驗證碼寄送、重設密碼與註冊回調功能。

## 用法

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- 參數按位置傳入：`(login, send?, reset?, signup?)`。
- 省略 `send` 或 `signup` 時隱藏註冊入口；省略 `login`、`send` 或 `reset` 時隱藏重設密碼入口。
- 電子郵件輸入框組件 [Input](../Input/) 僅在開啟電子郵件表單時，才透過動態 `import` 按需載入。
- 呼叫 `off()` 即可隨時取消註冊該外掛，Auth 介面會即時更新導覽列與註冊/重設入口。
