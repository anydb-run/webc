# 箭頭單選下拉選單

執行 `webc add DropChoice`。適用於在固定標題旁切換一種模式。目前項目使用藍色文字與左側 SVG 箭頭，重新展開時焦點會落在目前項目上。

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('手機登入', ['密碼登入', '簡訊登入'], 0)
```

- `DropChoice(dom, pick_li, cls?)` 依序接收選項回調，觸發按鈕的預設樣式為 `BtnIco`。
- `init(title, label_li, index?)` 設定讀屏名稱、選項文字以及由零開始的選中索引。首次預設選中第一個項目。切換語言時省略索引可保留選擇。
- 選中後收起選單並呼叫對應回調。上、下方向鍵移動焦點，Esc 取消。`unmount()` 移除按鈕、面板與監聽器。
- 一次性操作請使用 [DropMenu](https://webc.site/zh/ui/DropMenu)，圖示網格請使用 [DropGrid](https://webc.site/zh/ui/DropGrid)。
