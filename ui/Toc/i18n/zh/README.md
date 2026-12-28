# 文章目录大纲导航

基于 `Menu` 与 `scrollSpy` 组合的右侧浮动大纲组件，支持从文章容器自动扫描带 `id` 的标题、滚动联动高亮，以及 SSG 静态目录直接水合。

## 接入要点

先挂载正文，再把 `spyScan(article)` 的结果传给目录。切换文章后调用 `init(title, src)`，组件会替换旧的滚动监听。使用自定义滚动容器时，把同一个容器传给目录。卸载时调用 `unmount()`。

## 使用示例

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR 自动扫描渲染
const [init, unmount] = Toc(aside)
init('目录', spyScan(article_el))

// SSG 静态水合
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## 参数与导出

- `Toc(dom, scroll_view = window, offset = 110)` 返回 `[init, unmount]`。
- `init(title, src)` 同步更新标题与目录。`src` 为 `[[id, label, level, el?], ...]` 数组，与 `spyScan` 输出一致。
- 命名导出 `tocHydrate(root, scroll_view = window, offset = 110)`：接管静态渲染 `.Menu.Toc` 节点并绑定滚动高亮，返回卸载函数
