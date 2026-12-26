# 短底線標籤列

執行 `webc add TabLine`。適用於在同一區域切換多種檢視，例如「最近閱讀」和「我的收藏」。目前標籤會以深色文字和短底線標示。若需自帶內容面板或儲存選取項目，可使用 [Tab](https://webc.site/zh/ui/Tab)。

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('閱讀記錄', ['最近閱讀', '我的收藏'])
```

- `TabLine(dom, value_li, active_val, onChange)` 會依序掛載標籤，值可使用數字或字串。頁面需自行渲染初始內容。
- `init(title, label_li)` 一次設定標籤列的無障礙名稱與各項目文字。切換語言時再次呼叫，仍會保留選取項目與焦點。
- 點擊或按下左右方向鍵即可切換標籤，`Home` 和 `End` 鍵則會移至首尾。選取值變更時會呼叫 `onChange(value, keyboard)`，無需傳回值。`keyboard` 表示透過方向鍵或首尾鍵切換，適用於重建表單後恢復焦點。
- `setVal('saved')` 會主動切換，`setVal('saved', false)` 則只同步選取狀態。離開頁面時請呼叫 `unmount()`。

[Auth](https://webc.site/zh/ui/Auth) 將本元件與 [DropChoice](https://webc.site/zh/ui/DropChoice) 組合使用。手機密碼與簡訊登入共用同一個標籤，下拉選單會標示目前使用的登入方式。
