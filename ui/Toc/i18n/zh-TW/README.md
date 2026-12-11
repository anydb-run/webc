# 文章目錄大綱導航

基於 `Menu` 與 `scrollSpy` 組合的右側浮動大綱組件，支援從文章容器自動掃描帶 `id` 的標題、滾動聯動高亮，以及 SSG 靜態目錄直接水合。

## 使用範例

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// CSR 自動掃描渲染
const [setSource, setTitle, unmount] = Toc(aside, '目錄', article_el)

// SSG 靜態水合
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## 參數與導出

- 預設導出 `Toc(dom, title, src, scroll_view = window, offset = 110)`：`src` 支援容器元素或 `[[label, id, level], ...]`，傳回 `[setSource, setTitle, unmount]`
- 命名導出 `tocHydrate(root, scroll_view = window, offset = 110)`：接管靜態渲染 `.Menu.Toc` 節點並綁定滾動高亮，傳回解除安裝函式
