# 多帳號管理外掛

針對 [Auth](../Auth/) 的獨立帳號清單與切換外掛，未註冊時不載入 [ManageList](../ManageList/)、[Avatar](../Avatar/)、[Pop](../Pop/) 與 [Scroll](../Scroll/)。

## 用法

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- 可選參數 `renderAvatar(dom, avatar)` 可自訂頭像渲染，省略時預設使用 [Avatar](../Avatar/)。
- 清單中已登出帳號的重新登入動作，由目前已註冊的通道與第三方外掛動態決定。
- 未註冊此外掛時，`Auth` 直接進入登入表單，不顯示帳號清單與返回列表按鈕。
