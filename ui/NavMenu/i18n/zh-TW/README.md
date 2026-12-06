# NavMenu 響應式頂部導航選單

桌面端以橫向方式呈現玻璃膠囊導航連結（目前啟動的項目會以雙線描邊高亮 `.A` 顯示），視窗寬度 `<= 700px` 時會自動折疊成圓形選單按鈕，點擊後彈出 `ui/Side` 側邊抽屜導航，同時支援漸進式水合靜態渲染的 HTML `<a>` 連結清單。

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

- 桌面端的 `.NavList > .NavLink` 與行動端抽屜導航 `.NavDrawer > .NavLink` 共用同一狀態
- 啟動狀態 `.A` 採用玻璃擬真風格與 `3px double` 雙邊框質感
- 支援 SSG 預渲染直出、Web CSR 與 Lynx PAPI 跨端
