# NavMenu 響應式頂部導航選單

桌面端橫向展示相互獨立的玻璃膠囊導航連結（複用 `Btn` 的 `.BtnP`，與右側 `.BtnC` 同高同質感，目前項 `.A` 以內凹陰影標示），視埠寬度 `<= 700px` 自動摺疊為圓形漢堡按鈕，點擊彈出 `ui/Side` 側邊抽屜導航，同時支援漸進式水合靜態渲染的 HTML `<a>` 連結清單。

## 用法

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// 客戶端渲染
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['首頁', '/zh/', true],
    ['文件', '/zh/doc/dev', false],
    ['元件', '/zh/ui/', false]
  ],
  document.body
)

// SSG 靜態 HTML 漸進式水合（保留 SEO 直出 <a> 標籤）
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## 特性

- 桌面端 `.NavList > .NavLink.BtnP` 與行動端抽屜 `.NavDrawer > .NavLink` 共用同一狀態
- 桌面端連結樣式完全來自 `.BtnP`，無額外外框，左緣與頁面內容 `.PageW` 同線，無需負外邊距補償
- 支援 SSG 預渲染直出與 Web 客戶端渲染
