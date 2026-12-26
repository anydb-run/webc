# VirtualList 虚拟列表

搭配 `Scroll` 按可见范围渲染长列表，支持换行和等高网格行。演示包含一万条记录。

`VirtualList(view, list, estimate, render, grid = false)` 返回 `{ init, reveal, unmount }`。

- `view` 传入 `scrollView(inner)`，`list` 是容纳选项的元素，通常就是 `inner`。
- `estimate` 是每行预估高度，单位为像素，不含网格间距。多列网格传入 `grid = true`。
- `render(start, end)` 同步更新直接子元素，范围包含起点，不含终点。点击时需将局部序号加上 `start`。
- `init(count)` 在数据变化后重置位置。最多 32 项时直接渲染全部。
- `reveal(index, block)` 定位到指定项，默认仅滚动必要距离，也可传入 `'center'` 居中。
- `unmount()` 解除监听并还原占位样式，列表子元素由调用方管理。
