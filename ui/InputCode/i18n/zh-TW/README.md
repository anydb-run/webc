# 驗證碼輸入與重新發送倒數計時

執行 `webc add InputCode`。一個元件會掛載帳號與驗證碼兩個輸入框，一次設定兩行文案。

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('電子郵件', '驗證碼', '請輸入郵件中的驗證碼')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` 預設使用電子郵件，帳號為必填欄位。格式錯誤時會在帳號下方顯示提示，並停止發送。若為簡訊表單，則傳入 `'tel'`，再呼叫 `init('手機號碼', '驗證碼', '請輸入簡訊中的驗證碼')`。
- `init(account_label, code_label, hint?)` 會原地更新兩行的標籤與驗證碼提示。若省略提示，則會清除舊的提示。切換語言時會保留輸入值、焦點與倒數計時。
- `sendCode(account, signal)` 會接收已去除首尾空格的電子郵件或手機號碼字串，以及 `AbortSignal`。可直接傳回等待秒數，也可傳回 `Promise<number>`。範例預設傳回 `60`，也就是 60 秒後允許重新發送。正式上線時，應以伺服器傳回的秒數為準。
- 只有正數才會啟動倒數計時。傳回 `0` 表示尚未發送，發生錯誤時按鈕會顯示重新嘗試。發送期間，按鈕會顯示 [Load](https://webc.site/zh/ui/Load) 動畫；發送成功後則顯示「已發送」與[圓環倒數計時](https://webc.site/zh/ui/Countdown)。滑鼠懸停、輕觸或使用鍵盤聚焦時，可查看重新發送的提示。在發送與倒數計時期間無法重複發送。元件解除載入時，會中斷發送請求。
- 發送成功後，焦點會移到驗證碼輸入框。`code.value` 是字串，且會保留開頭的零。切換帳號或發送成功後，舊的驗證碼與對應的錯誤提示會一併清除。切換回原本的帳號時，會恢復剩餘時間。
- `unmount()` 會解除載入兩行輸入欄位、取消請求，並清理驗證碼、定時器與監聽器。

## 表單已有帳號輸入框

範例中的 `initSender` 是由本元件導出的 `init`。

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('驗證碼', '請輸入郵件中的驗證碼')
```

`account` 是已有的原生輸入框，由表單管理。重複使用相同的 `mount` 可在不同表單之間保留倒數計時。簡訊登入、註冊與重設密碼會分別建立發送器，各自獨立計時。

與 [InputPhone](https://webc.site/zh/ui/InputPhone) 組合使用時，請使用 `mount(form, phone.input, phone.number)`。第三個可選參數是用來讀取帳號字串的函數；發送、判斷帳號變更與倒數計時都會使用該函數傳回的完整號碼。
