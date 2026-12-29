# 手機與簡訊登入外掛

針對 [Auth](../Auth/) 的獨立手機渠道外掛，可依據需求注入簡訊登入、手機密碼登入、驗證碼傳送、重設密碼與註冊回調功能。

## 用法

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- 參數依位置傳入：`(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`。
- 同時啟用手機密碼登入與簡訊登入時，頂端分頁會依需求動態載入 [DropChoice](../DropChoice/)，提供子方式切換。
- 只啟用其中一種方式時，不會載入 `DropChoice`。
- [InputPhone](../InputPhone/) 僅在開啟手機表單時，才透過動態 `import` 按需載入。
