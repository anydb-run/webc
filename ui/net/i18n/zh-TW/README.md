# 設定網站請求

執行 `webc add net` 安裝元件，用 `init(url)` 設定站台請求地址。

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` 接受完整的 HTTP 或 HTTPS 網址字串。請求路徑以單一 `/` 開頭，例如 `apiUrl('/user')`。未設定網址時呼叫會報錯。
- `setFetch(fn)` 注入傳輸函式 `(url, init) => Promise<Response>`。`langFetch` 在傳送前補充語言標頭。
- `setOnError(fn)` 的回呼接收請求地址和狀態碼或錯誤物件。主動中止不會觸發錯誤回呼。
- 離開站台時呼叫 `offError()` 註銷回呼，呼叫 `unset()` 解除網址綁定。

## HTTP 介面傳回值

`apiUrl(path)` 傳回拼接後的完整網址字串。以下請求函數都接收 `(path, init?)`，預設攜帶憑證和目前語言標頭。用 `await` 讀取結果。

- `fReq` 傳回原始的 `Response`，可讀取回應標頭或流。
- `fTxt` 傳回純文字字串，空內容傳回空字串。
- `fJson` 傳回解析後的 JSON 值，空內容傳回 `undefined`，格式錯誤時拋出解析異常。
- `fBin` 傳回 `Uint8Array`，適合讀取驗證碼等二進位資料。
- `fRaw` 傳回 `[status, bytes]`，分別為數字狀態碼和 `Uint8Array`。它跳過統一的 HTTP 狀態檢查和錯誤回調，網路異常直接拋出。

前四個函數共用 `fReq` 的錯誤處理。網路請求失敗時拋出原錯誤。HTTP 狀態為 2xx、0、301 或 304 時傳回回應，其他狀態觸發錯誤回調並拋出原始的 `Response`。
