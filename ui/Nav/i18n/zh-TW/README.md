# 透明懸浮式吸頂導航欄

無邊框透明雙側插槽導覽列，共用 `Lg` 佈局權杖 `--w-max` 與 `--pad-x`，與下方內容左右對齊，支援隨滾動容器向下捲動時自動收起、向上滑動時浮出，並匯出基於 `rx.hook(true)` 的 `[onNav, navEmit]`，供整頁連動 `--nav-top` 等外部狀態。

## 使用範例

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## 參數與匯出

- 預設匯出 `Nav(dom, scroll_view, onState)`：掛載左右插槽與滾動顯隱監聽，回傳 `[left, right, unmount]`
- 具名匯出 `navBind(root, scroll_view, onState)`、`onNav(fn)`、`navEmit(hide, floated)`：綁定既有導覽節點並共用顯隱狀態通知
