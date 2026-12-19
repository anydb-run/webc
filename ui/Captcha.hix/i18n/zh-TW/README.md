# 為 hix 請求接入驗證碼

[hix](https://crates.io/crates/hix) 的 Rust 後端使用 [hix_captcha](https://crates.io/crates/hix_captcha) 處理驗證碼請求，透過 [captcha_verify](https://crates.io/crates/captcha_verify) 出題與校驗。前端執行 `webc add Captcha.hix`，會同時安裝驗證碼組件與網路依賴。

## 在地示範

在 Hix 倉庫的 `demo` 目錄執行 `./build.sh`，再執行 `PORT=18762 ./target/debug/hix_demo`。本頁的互動示範透過 `POST /captcha` 取得真實題目，並顯示題圖尺寸與 WebP 大小。點滿後呼叫 `todo.verify`，由 Rust 核驗。答錯會收到新的題目，待辦資料則維持不變。

如果只想在瀏覽器內體驗，請開啟 [Captcha](https://webc.site/zh/ui/Captcha) 的離線示範。

## 全站預設設定

執行 `webc add api` 後，呼叫 [init(url)](https://webc.site/zh/ui/api)。`ui/Captcha.hix/default.js` 已綁定驗證碼彈出視窗。它只負責設定取題函數，答案則由適配器回傳至原本的 RPC。

需要驗證的請求會依序排隊。輪到當前請求時，才會開啟彈出視窗並載入驗證碼組件，期間會顯示 `Load`。取消請求或註銷網站後，不會掛載已失效的驗證碼。

## 單獨啟用驗證碼

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## 自訂取題

編輯 `ui/Captcha.hix/default.js`。`init(fetchChallenge)` 會註冊取題函數，並回傳註銷函數。預設的 `load(signal)` 會接收 `AbortSignal`，並回傳 `Promise<Uint8Array>`。

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## 流光點選

預設每題進行一輪。組件會將伺服器傳回的動畫 WebP 直接交由瀏覽器播放，並依序顯示三個提示圖示。使用者點滿後，適配器會將題目標識與原圖座標編碼為答案，並重新嘗試目前的呼叫。更換題目時，會釋放上一張動畫與提示圖的臨時位址。

## 取題與提交的结果

- `POST /captcha` 的回應主體是 hix 的二進位題目。適配器會將其解碼為 `[seed, round_li, width, height]`，再交給 [Captcha](https://webc.site/zh/ui/Captcha)。請求失敗時會拋出錯誤。
- `send(answer)` 會使用編碼後的答案重新嘗試原本的 RPC。再次遇到驗證碼時，會回傳題目的位元組；空的位元組陣列則表示需要重新取題。回傳 `true` 表示驗證碼流程結束，原本的 RPC 業務結果或錯誤仍由原呼叫方接收。
- 一般請求或串流請求收到首幀的 `STATE_CAPTCHA` 時，會自動彈出視窗。若有現有的題目，則直接顯示；只有在缺少題目或點擊重新整理時，才會請求 `POST https://api.example.com/v1/captcha`。
- 客戶端可單獨重新嘗試原呼叫，並將答案寫入請求主體的 `extra_li`，類型為 `EXTRA_CAPTCHA_ANSWER`。答案直接使用二進位格式，其他擴充則維持不變。答錯後，會在同一個彈出視窗中更換題目。若需要先驗證再送出業務請求，請呼叫 `reqCap` 或 `streamCap`。
- 多個請求會依序彈出視窗，並各自提交答案。關閉彈出視窗時，對應的請求會以 `AbortError` 結束。切換網站前，請呼叫 `unset()` 關閉彈出視窗、取消排隊並註銷設定。
