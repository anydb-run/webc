# 滚动锚点高亮追踪

轻量纯 JS 滚动监听器，实时计算视口或滚动容器内当前阅读到的标题索引，驱动侧栏目录自动高亮；同时提供标题自动扫描工具 `spyScan`。

## 接入要点

传入按阅读顺序排列的标题节点和 `onActive(index, el)`。绑定时立即同步当前项，后续只在命中项变化时回调。正文重建后先解除旧监听，再用新标题列表重新绑定。

## 使用示例

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## 参数与导出

- 默认导出 `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`：`target_li` 固定为元素数组，监听 `scroll_view` 滚动事件，当命中元素下标变化时回调 `onActive(idx, el)`，返回清理函数 `unmount()`
- 命名导出 `spyScan(container, sel = 'h2[id], h3[id]')`：扫描容器内带 `id` 的标题元素，返回 `[[id, text, level, el], ...]`
