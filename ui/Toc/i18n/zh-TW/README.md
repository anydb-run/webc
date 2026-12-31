# 文章目錄大綱導航

基於 `Menu` 與 `scrollSpy` 組合的右側浮動大綱組件，支援從文章容器自動掃描帶 `id` 的標題、滾動聯動高亮，以及 SSG 靜態目錄直接水合。

## 接入要點

先掛載正文，再把 `spyScan(article)` 的結果傳給目錄。切換文章後呼叫 `init(title, src)`，元件會替換舊的滾動監聽。使用自訂滾動容器時，把同一個容器傳給目錄。卸載時呼叫 `unmount()`。

## 使用範例

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR 自動掃描渲染
const [init, unmount] = Toc(aside)
init('目錄', spyScan(article_el))

// SSG 靜態水合
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## 參數與導出

- `Toc(dom, scroll_view = window, offset = 110)` 傳回 `[init, unmount]`。
- `init(title, src)` 同步更新標題與目錄。`src` 為 `[[id, label, level, el?], ...]` 陣列，與 `spyScan` 輸出一致。
- 命名導出 `tocHydrate(root, scroll_view = window, offset = 110)`：接管靜態渲染 `.Menu.Toc` 節點並綁定滾動高亮，傳回解除安裝函式
