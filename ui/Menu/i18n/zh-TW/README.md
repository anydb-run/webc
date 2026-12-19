# 吸頂霧面側邊導覽選單

無縫液態玻璃吸頂側邊導航面板（無外陰影），透過 `var(--nav-top, 68px)` 隨頂部導航欄收起/顯現平滑聯動定位並限制可視區高度，內置標題分割線、多級縮進（`.L3`）與當前態左側藍色指示條，支援 CSR 動態渲染與 SSG 漸進水合。

## 接入要點

傳入 `[label, href, active, level]` 清單即可保留連結原生行為。需要站內導航時傳 `onPick(href, index, label)`，選中項會先更新。已有靜態選單可直接用 `menuHydrate` 綁定。卸載時呼叫對應的清理函式。

## 使用範例

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('文件', [
  ['快速入門', '#start', true],
  ['目錄結構', '#tree', false, 3]
])

// 漸進式水合靜態渲染 DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## 參數與匯出

- `Menu(dom, onPick = null, cls = '')` 掛載側欄並回傳 `{ root, init, setActive, unmount }`。`cls` 追加到根節點類名。
- `init(title, item_li)` 同步更新標題與連結清單。每項為 `[label, href, active?, level?]`，`level` 大於 2 時使用 `.L3` 等縮排類，省略時依一級項處理。標題為空字串時隱藏標題列。
- `setActive(indexOrHref)` 依由零開始的下標或連結位址更新目前項並捲動至可見位置。
- 傳入 `onPick(href, index, label)` 後，點擊連結前會更新目前項、阻止原生跳轉並觸發回調，回調返回後由應用程式決定導航。
- 命名匯出 `menuHydrate(root, onPick = null)`：直接接管預渲染的 `.Menu` 節點並回傳 `[setActive, unmount]`。節點缺少 `.MenuList` 時回傳空操作函式。
