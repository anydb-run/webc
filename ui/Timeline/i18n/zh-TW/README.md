# 年份分組日期卡片時間線導航

用於部落格文章清單與版本日誌的年份分組日期卡片清單，桌面端為固定側邊欄，窄螢幕（`<= 860px`）退化为頁面寬度的普通清單，支援 CSR 渲染與 SSG 靜態水合。

## 接入要點

時間線以分組清單作為資料來源。傳入 `onPick(href, name)` 後由應用程式處理跳轉。`init(title, group_li)` 會同步更新標題、年份分組與總數。`setActive(indexOrHref)` 則單獨更新目前項目。靜態頁面只需呼叫 `timelineHydrate(root)` 接管標籤篩選。

## 使用範例

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('部落格', [
  ['2026', [['引擎發布', '12-06', '/blog/release', true, '2026-12-06']]]
])

// 漸進式水合靜態 DOM（掛載標籤選單篩選）
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## 參數與匯出

- `Timeline(dom, onPick = null, extraRender = null)` 會回傳 `[init, setActive, unmount]`。
- `init(title, group_li)` 會更新標題、分組與數量。每個分組為 `[年份, 文章清單]`，每篇文章為 `[標題, 日期, 連結, 是否選中, ISO 日期]`，連結預設為空字串，選中狀態預設為假；若省略 ISO 日期，則使用顯示的日期文字。
- `setActive(indexOrHref)` 會根據由零開始的索引或連結位址更新目前項目。若傳入 `onPick(href, name)`，點選卡片時會阻止原生的跳轉並觸發回調；回調結束後，由應用程式自行決定是否進行導航。
- `extraRender(act)` 會在首次掛載時接收操作區節點，可用來新增按鈕或元件，並回傳清理函式。
- 命名匯出 `timelineHydrate(root)`：將 SSR 直接輸出的 `.TagFilter` 下拉選單水合為 `ui/TagFilter`，並根據卡片的 `data-tag` 隱藏不相符的卡片與空年份，最後回傳解除安裝函式。
