# 鍵盤輸入態判斷與無障礙觸發

提供可編輯輸入元素判定與 Enter / Space 鍵盤激活綁定，供自訂按鈕與全域快速鍵使用。

## 使用範例

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## 匯出介面

- `isEditable(el)`：判斷節點是否為 `INPUT`、`TEXTAREA`、`SELECT` 或可編輯區域
- `onKeyTap(el, fn)`：為非原生按鈕節點綁定 `Enter` 與 `Space` 鍵觸發並傳回解除綁定函式
