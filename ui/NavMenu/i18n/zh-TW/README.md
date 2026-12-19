# NavMenu 響應式頂部導航選單

桌面端以橫向方式展示彼此獨立的玻璃質感胶囊導航連結（複用 `Btn` 的 `.BtnP`，與右側 `.BtnC` 保持同高同質感，目前項目 `.A` 以內凹陰影標示），視窗寬度 `<= 700px` 時自動折疊為圓形漢堡按鈕，首次點擊時按需載入 `ui/Side` 側邊抽屜導航，同時支援漸進式水合靜態渲染的 HTML `<a>` 連結清單。

## 接入要點

呼叫 `NavMenu(dom, pop_dom?, onPick?)` 掛載，回傳 `[init, setActive, unmount]`。使用 `init(items, active?)` 同時設定連結與目前頁面，每個項目只需 `[label, href]`。目前頁面可傳入連結地址或從 0 開始的索引，若省略則沿用上一次選取。如需單獨切換目前頁面，使用 `setActive(key)`。

桌面導航與行動抽屜共用可選的 `onPick(href, index, label)`，無需回傳值。傳入回呼後由應用程式處理跳轉。靜態導航呼叫 `navMenuHydrate` 綁定現有連結，解除掛載時呼叫回傳的清理函式。

## 用法

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// 客戶端渲染
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['首頁', '/zh/'],
  ['文件', '/zh/doc/dev'],
  ['元件', '/zh/ui/']
], '/zh/')

// SSG 靜態 HTML 漸進式水合（保留 SEO 直出 <a> 標籤）
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## 特性

- 桌面端 `.NavList > .NavLink.BtnP` 與行動端抽屜 `.NavDrawer > .NavLink` 共用同一狀態
- 桌面端連結樣式完全來自 `.BtnP`，無額外外框，左緣與頁面內容 `.PageW` 同線，無需負外邊距補償
- 支援 SSG 預渲染直出與 Web 客戶端渲染

## 參數與匯出

- 預設匯出 `NavMenu(dom, pop_dom = null, onPick = null)`，回傳 `[init, setActive, unmount]`。`pop_dom` 為行動抽屜的掛載容器，若省略則使用選單根節點。
- `init(items, active = 上次選擇)` 設定連結清單與目前項目。每個項目為 `[label, href]`，`active` 可傳入連結地址或從零開始的索引。
- `setActive(indexOrHref)` 更新目前項目並收起行動抽屜。`onPick(href, index, label)` 在桌面或抽屜中點擊時觸發，觸發前已更新目前項目並阻止原生跳轉。
- 命名匯出 `navMenuHydrate(root, pop_dom = $root(), onPick = null)`：接管預先渲染的 `.NavMenu`，`pop_dom` 預設為頁面根節點，回傳解除掛載函式。若缺少按鈕或清單，則回傳空操作函式。
