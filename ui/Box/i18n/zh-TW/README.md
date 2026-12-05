# 模態彈出框（支援遮罩、關閉按鈕與 Esc 關閉）

用於置中的毛玻璃模態浮層，支援自訂卡片內容與關閉回調。

## 使用範例

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, '提示內容')
  $add(card, title)
  return () => {}
})
```

## 參數說明

- `render(card, boxClose)`：掛載彈窗內容並可回傳清理閉包
- `dom`：掛載目標容器，預設使用 `$root()`
- `cls`：附加至根節點 `.Box` 的額外類別名稱（如 `Wide` 寬彈窗）
- `onClose`：彈窗關閉後的通知回調
- `closable`：是否允許遮罩、右上角按鈕及 `Esc` 關閉，預設 `true`
