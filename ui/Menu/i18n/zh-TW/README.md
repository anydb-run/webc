# 吸頂霧面側邊導覽選單

無縫液態玻璃吸頂側邊導航面板（無外陰影），透過 `var(--nav-top, 68px)` 隨頂部導航欄收起/顯現平滑聯動定位並限制可視區高度，內置標題分割線、多級縮進（`.L3`）與當前態左側藍色指示條，支援 CSR 動態渲染與 SSG 漸進水合。

## 使用範例

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  '文件',
  [
    ['快速入門', '#start', true],
    ['目錄結構', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// 漸進式水合靜態渲染 DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## 參數與匯出

- 預設匯出 `Menu(dom, title, item_li, onPick)`：條目格式為 `[label, href, active, level]`，回傳 `{ setItems, setActive, setTitle, unmount }`
- 具名匯出 `menuHydrate(root, onPick)`：直接接管預先渲染的 `.Menu` 節點，回傳 `[setActive, unmount]`
