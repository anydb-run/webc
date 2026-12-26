# 可搜尋國家或地區區號的手機號碼輸入框

使用 [SelectSearch](https://webc.site/zh/ui/SelectSearch) 按區號、目前語言的地區名、英文名或兩位地區代碼篩選。按上下鍵選擇，Enter 鍵確認，Esc 鍵取消。也可以在手機號碼欄位貼上帶加號的完整號碼。

```js
const phone = InputPhone(form)
phone.init('手機號碼')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('手機號碼', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- `InputPhone(dom, value = '', selected = '')` 的第三個參數指定地區和區號。初始值可填入本地號碼或以 + 開頭的完整號碼，完整號碼會按最長區號拆分。
- `init(label, hint?)` 原地更新手機號碼標籤和提示。切換介面語言時，地區名稱會由瀏覽器的 `Intl.DisplayNames` 更新。
- `input` 是本地號碼輸入框。切換區號時也會觸發該輸入框的 `input` 事件。
- `number()` 傳回帶加號和區號的號碼字串，會移除空格、括號與連字符，但保留開頭零。若區號無效、本地號碼為空、包含非數字字元，或總共超過 15 位數字時，則傳回空字串。各地區號碼規則由業務方驗證。
- `selection()` 傳回由地區代碼與區號組成的選項識別碼，例如 `CA+1`。重新掛載時傳回此值，可區分共用區號的地區。
- `preference()` 傳回已選的地區識別碼；自動推斷時傳回空字串。重新掛載時傳回此值，可保留自動配對行為。
- `unmount()` 關閉下拉選單，解除儲存綁定，移除節點、監聽器與語言訂閱。

## 預設區號與本機記憶

未指定初始號碼和地區時，優先讀取同名稱的記錄。若無記錄，則使用 [$i18n](https://webc.site/zh/ui/$i18n) 目前語言的 `LANG`，並透過 [country](https://webc.site/zh/ui/country) 推斷常用地區。例如 `zh` 選 +86、`zh-TW` 選 +886、`ja` 選 +81。若地區不在簡訊清單中，則使用 +86。只有未編輯且為空的輸入框會隨語言切換而改變預設區號。

預設不會讀寫本機儲存。呼叫 `setName('checkout')` 後，輸入框的 `name` 會設為 `checkout`，並透過 [storeBind](https://webc.site/zh/ui/storeBind) 在 `webc:phone:checkout` 記錄最近輸入的地區、區號與本地號碼。同名稱的實例會在同一頁面與同源的分頁間同步。收件人、聯絡人等獨立欄位應使用不同名稱。

清除號碼時會保留區號。呼叫 `setName('')` 會停止同步，但保留目前值與既有記錄。號碼以純文字形式儲存在瀏覽器中，共用設備時應謹慎啟用。

## 區號來源

區號依據[阿里雲國際電話代碼](https://help.aliyun.com/zh/sms/product-overview/dialing-codes)整理，並根據[簡訊目的地清單](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland)補充[荷屬加勒比區號 +599](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26)。清單儲存在本機，實際可寄送範圍仍以簡訊服務的開通狀況為準。
