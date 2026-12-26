# 鍵盤輸入態判斷與無障礙觸發

提供可編輯輸入元素判定與 Enter / Space 鍵盤激活綁定，供自訂按鈕與全域快速鍵使用。

## 接入要點

為自訂控件接入鍵盤啟動時，用 `onKeyTap(el, fn)` 綁定 Enter 和空白鍵，卸載時執行傳回的解綁函數。原生按鈕已有鍵盤啟動行為。頁面快速鍵可以先用 `isEditable(event.target)` 排除文字輸入。

## 使用範例

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## 匯出介面

- `isEditable(el)`：判斷節點是否為 `INPUT`、`TEXTAREA`、`SELECT` 或可編輯區域
- `onKeyTap(el, fn)`：為非原生按鈕節點綁定 `Enter` 與 `Space` 鍵觸發並傳回解除綁定函式

## 清單、網格與標籤頁

- `verticalStep(event)` 按上鍵傳回 `-1`，按下鍵傳回 `1`。
- `horizontalStep(event, root?)` 根據閱讀方向處理左右鍵。預設使用文件方向，傳入容器時按容器的實際排版方向判斷。
- 兩個函數只會阻止對應方向鍵的預設行為。其他按鍵、輸入法組字期間的按鍵以及已處理的事件都會傳回 `0`。
- `cycleIndex(index, delta, size)` 以步長 `1` 或 `-1` 在清單兩端循環。未選取時從首項或末項開始，空清單傳回 `-1`。
