# 浮動標籤液態玻璃輸入框

以純 CSS 實現的浮動標籤輸入框，未輸入時標籤置中並作為佔位提示；取得焦點或已有內容時，平滑縮放並上浮至頂部成為標籤；同時匯出輕量掛載函式，切換語言時可在原地重新載入標籤與提示，且不會遺失輸入內容與焦點。

## 接入要點

掛載只需要容器。預設會產生空白文字框。`init(label, hint?)` 一次設定浮動標籤與聚焦提示，輸入值、必填與停用狀態直接透過原生輸入框控制。移除表單前請呼叫 `unmount()`。

密碼可使用 [InputPassword](https://webc.site/zh/ui/InputPassword)，驗證碼可使用 [InputCode](https://webc.site/zh/ui/InputCode)。密碼框與綁定到現有帳號的驗證碼框都會回傳 `[input, init, unmount]`。

## 使用範例

```js
const [in_email, initEmail, un_email] = Input(form, '', 'email'),
  [in_pass, initPass, un_pass] = InputPassword(form),
  [in_url, initUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    initEmail(email)
    initPass(pass, pass_hint(8))
    initUrl(verify_url)
  })
```

靜態 HTML 頁面也可直接撰寫如下結構，以複用純 CSS 樣式：

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## 介面與參數

- `Input(dom, val = '', type = 'text', cls = '')`：向 `dom` 掛載 `<label class="Input">` 並回傳 `[ipt, init, unmount]`
- `ipt`：原生 `<input>` 元素，可直接讀寫 `.value` 或設定 `.disabled = true`
- `init(label, hint?)` 會原地更新文字，同時保留輸入內容與焦點。若省略提示，則會清除舊提示，並保留 CSS 狀態切換所需的空格。
- `unmount()`：卸載節點並進行清理

## 樣式類別與狀態說明

- `.Input`：預設高度為 `52px` 的液態玻璃浮標輸入框，支援 RTL 邏輯定位與懸浮焦點光暈
- `.Input.Sm`：緊湊型設計，高度為 `42px`、圓角為 `10px`，適用於工具列與表單組合行
- `.Input.Mono`：輸入內容切換為等寬字體 `--font-mono`，標籤則維持使用一般的無襯線字體
- `.Input.Err`：錯誤驗證狀態，外框、焦點光暈、游標與浮動標籤都會統一切換為警示紅色
- `input:disabled`：自動呈現停用狀態，背景為半透明灰色，游標亦會呈現停用樣式

## 組合輸入框

- `.InputStack` 會以直向方式排列表單控制項，讓錯誤提示緊接在對應的輸入框下方。可透過 `--input-gap` 調整間距。
- `.InputRow` 會將輸入框與區號選擇器、驗證碼按鈕等控制項並排顯示，輸入框則佔據剩餘寬度。
- 預設從 `Input/action.js` 匯入 `inputAction`，並與 [Btn](https://webc.site/zh/ui/Btn) 搭配使用。`inputAction(dom, icon, value?, type?, cls?)` 會回傳 `{ input, init, row, button, unmount }`。傳入按鈕的圖示類別名稱，再為按鈕設定無障礙名稱與點擊行為。密碼顯示切換與日期選擇器皆共用此結構。
- 組合行加上 `.InputGroup` 後，錯誤提示會顯示在整行下方。區號、驗證碼按鈕與密碼顯示切換則會維持在原本位置。

## 錯誤提示

輸入時會隱藏舊提示。已填寫的內容會在失去焦點時檢查格式；空的必填欄位則會在提交或呼叫 `reportValidity()` 時顯示提示。多個欄位同時出錯時，焦點會回到第一個錯誤欄位。提示透過 `aria-errormessage` 與輸入框關聯，並保留原有的 `aria-describedby`。

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? '使用者名稱不能包含 @' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('使用者名稱')
inputRequired(name)
```

- `inputRequired(input)` 會將欄位設定為必填。一般文字框若沒有自訂格式，還會攔截純空白內容。密碼則會保留使用者輸入的空格。
- `inputValidity(input, message, show?)` 會立即更新原生驗證，並回傳目前顯示的提示。輸入時傳入 `false` 可延遲顯示；選取錯誤檔案等需要即時提示的場景則傳入 `true`。切換語言時省略第三個參數，即可保留目前的顯示狀態。空字串會清除自訂錯誤，但原生的必填與格式檢查仍會生效。
- `Input` 會自動綁定提示。獨立的原生控制項可在掛載後呼叫 `const unbind = inputFeedback(input)`，例如頭像檔案選擇器。移除前請呼叫 `unbind()`。
- 由多個欄位共同決定的結果，可使用 `errorBox('EditError')` 建立表單階層的提示節點。表單失敗時會寫入文字，重新輸入或重試時則會清空。網路異常與儲存失敗不會改變欄位的原生有效性。
