# 多輪二進制點選驗證碼

基於 `@i18n.site/icode` 二進位編碼協議的點選驗證碼組件，內建 `POST /captcha` 挑戰擷取、原位失敗重新載入、多語言實時切換與 FIFO 串行彈出式視窗佇列，並與 `hix` 框架伺服端驗證碼中間件及 `reqCap` 主動驗證相容。

- 掛載：`Captcha(dom, onSubmit, opt_li?)` 傳回解除掛載函式。透過 `POST` 請求 `CAP_PATH`（預設 `/captcha`）取得 `Challenge` 畫面；點擊完成後以編碼 `(Seed, Vec<(u16, u16)>)` 呼叫 `onSubmit(frame, signal)`：傳回 `Uint8Array` 時原地重新載入挑戰、傳回 `false` 時重新擷取挑戰、傳回 `true` 或 `undefined` 時進入完成狀態並觸發 `CAP_DONE`
- 彈出式視窗：`captchaOpen(onSubmit, opt_li?)` 在玻璃彈出式視窗中執行驗證碼並透傳 `onSubmit`，完成時傳回 `true`，關閉視窗或收到外部 `CAP_SIGNAL` 中斷時傳回 `undefined`
- 整合：`captchaSolver(opt_li?)` 傳回 `[handler, abort]` FIFO 串行彈出式視窗處理器；`captchaSolve` 為預設實例，可直接傳入 `netConf([[NET_ON_CAPTCHA, captchaSolve]])`。同時觸發多個驗證碼請求時，依先到先服務原則逐一開啟彈出式視窗；佇列中等待的呼叫若被 `AbortSignal` 中斷則立即結束，但不會中斷目前開啟的視窗；中斷目前執行的呼叫或關閉視窗後，即切換至下一個等待項目
- 編解碼：`js/codec.js` 複用 `@i18n.site/icode` 導出的 `challengeDecode` 與 `clickEncode`，座標直接以數字陣列傳遞

## 選項常數（`[[鍵, 值], ...]`）

- `CAP_PATH`：取得挑戰畫面的 `POST` 路徑或位址，預設 `/captcha`
- `CAP_CHALLENGE`：可選預載入的二進位挑戰畫面 `Uint8Array`，解析失敗時自動切換回 `CAP_PATH`
- `CAP_DOM`：可選用於掛載彈出式視窗的容器節點
- `CAP_SIGNAL`：可選 `AbortSignal`，中斷時關閉彈出式視窗並取消尚未完成的請求
- `CAP_DONE`：可選完成回調，於成功狀態顯示結束後觸發
- `SOLVER_FN` / `SOLVER_ABORT`：`captchaSolver()` 傳回元組的索引常數
