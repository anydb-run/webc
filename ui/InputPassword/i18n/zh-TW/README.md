# 可查看密碼的輸入框

執行 `webc add InputPassword`。元件複用 [Input](https://webc.site/zh/ui/Input) 的浮動標籤與原生輸入框。點擊右側眼睛圖示切換顯示與隱藏，並保留輸入值與游標位置。

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('新密碼', '請輸入新密碼')
```

- `InputPassword(dom, value?, cls?)` 預設隱藏密碼，初始值為空。`cls` 支援 `Sm`、`Err` 等 [Input 樣式](https://webc.site/zh/ui/Input)。
- 登入預設使用 `current-password`。註冊或重設密碼時，將 `input.autocomplete` 設為 `new-password`。
- `init(label, hint?)` 一次更新標籤與聚焦提示；省略提示時會清除舊提示。可在 `$i18n` 回調中呼叫。檢視按鈕的讀屏文字由元件自行更新。
- 設定 `input.disabled = true` 時會隱藏檢視按鈕。呼叫 `unmount()` 會清空密碼，並移除節點與監聽器。
