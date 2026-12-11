# 文章目录大纲导航

基于 `Menu` 与 `scrollSpy` 组合的右侧浮动大纲组件，支持从文章容器自动扫描带 `id` 的标题、滚动联动高亮，以及 SSG 静态目录直接水合。

## 使用示例

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR 自动扫描渲染
const [setSource, setTitle, unmount] = Toc(aside, '目录', spyScan(article_el))

// SSG 静态水合
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## 参数与导出

- 默认导出 `Toc(dom, title, src, scroll_view = window, offset = 110)`：`src` 固定为 `[[id, label, level, el?], ...]` 数组，与 `spyScan` 输出一致，返回 `[setSource, setTitle, unmount]`；需要从容器扫描时先调用 `spyScan(container)`
- 命名导出 `tocHydrate(root, scroll_view = window, offset = 110)`：接管静态渲染 `.Menu.Toc` 节点并绑定滚动高亮，返回卸载函数
