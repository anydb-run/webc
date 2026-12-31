# 自動排版的圖示選單

執行 `webc add DropGrid`。圓形三角按鈕會展開圖示面板，適用於工具列與登入彈出視窗。面板會根據容器的寬度、視窗餘量以及最長標籤來選擇行列數，最後一行則以置中方式呈現。當高度不足時可進行捲動。

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('更多操作', ['複製', '分享'])
```

- `DropGrid(dom, item_li, cls?)` 利用 `dom` 的寬度來排版圖示。`cls` 是觸發按鈕的樣式，預設為 `BtnC`。
- 每個項目皆為 `[回調, 圖示類別名稱]`，並透過 `.CopyIcon > .Ico` 設定圖示。`init(title, label_li)` 會同步更新按鈕的語音讀取名稱與選項文字，已展開的面板會重新進行測量。
- 使用方向鍵可跨行或左右移動，按下 Enter 鍵執行，按下 Esc 鍵則收起選單並將焦點還給按鈕。本元件複用 [DropMenu](https://webc.site/zh/ui/DropMenu) 的定位與關閉邏輯。移除前請呼叫 `unmount()`。
- 如果需要在外部直接顯示部分按鈕，請使用 [DropBar](https://webc.site/zh/ui/DropBar)。
