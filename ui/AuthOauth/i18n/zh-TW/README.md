# 第三方授權登入外掛

針對 [Auth](../Auth/) 的獨立第三方帳號登入外掛，可根據需要注入授權回調與平台清單，並在開啟登入表單時動態載入 [DropBar](../DropBar/)。

## 用法

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- 參數以位置方式傳入：`(authorize, provider_li)`。
- 每個項目格式為 `[顯示名稱, CSS 類別名, 平台數位 ID]`，ID 需避開 `1` 至 `8`。
- `provider_li.js` 內建了九個常用平台與配套的圖示樣式；自訂平台時可不匯入該檔案。
