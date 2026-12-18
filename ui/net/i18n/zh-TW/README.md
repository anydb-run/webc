# 全域網路與介面設定

基於 `@i18n.site/icode/hix/net.js` 的輕量全域設定與請求工具模組，不會修改 `globalThis.fetch`。

- `netConf(opt_li)`：根據 `[鍵常數, 值]` 元組清單設定全域 API 字首、傳輸層、驗證碼處理程式與錯誤回調
- `apiUrl(path)`：將相對路徑拼接至全域 `NET_API`（`CONF[NET_BASE]`）字首，絕對位址則原樣傳回
- `fReq` / `fTxt` / `fJson` / `fBin`：預設會附帶憑證資訊，並自動加入目前的 `@webc.site/i18n` 語言標頭 `accept-language`；發生網路錯誤或非成功狀態時會自動觸發 `NET_ON_ERR`
- `fRaw(url, init)`：拼接 `apiUrl`，並附帶憑證資訊與 `accept-language`，傳回 `[status, Uint8Array]`，供需要自行區分狀態碼的二進位互動元件使用
- `optPick(opt_li, key)`：從 `[[鍵, 值], ...]` 清單中，依照後寫入覆蓋的順序讀取設定項目

## 設定項目常數

- `NET_API`：主要 API 字首，透過 `set(NET_BASE, val)` 設定
- `NET_FETCH`：自訂傳輸函數 `(url, init) => Promise<Response>`；傳入 `null` 會恢復使用原生的 `fetch`
- `NET_ON_CAPTCHA`：註冊給 `set(ON_CAPTCHA, fn)` 的驗證碼處理函數
- `NET_ON_ERR`：全域錯誤回調 `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// 設定全域介面字首、驗證碼彈出視窗與錯誤提示
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
