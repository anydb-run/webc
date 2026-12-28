# 轻量虚拟叠加滚动条容器

隐藏原生滚动条并在纵横双轴绘制悬浮拖拽滑块。

## 接入要点

先给宿主留出可滚动的高度或宽度，再把子内容挂到返回的 `inner`。异步插入、删除内容或从隐藏变为可见后调用 `sync()` 更新滚动条。卸载先清理子内容，再调用 `unmount()`。

## 使用示例

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## 参数与返回值

- `dom`：外层定高或定宽宿主节点
- `axis`：滚动方向，`'v'`（纵向）或 `'h'`（横向）
- `cls` 为附加样式类名。下拉框等不定高的纵向列表可用 `Scroll(container, 'v', 'Fit')`，在滚动组件根节点 `.Scroll.V.Fit` 上设置 `max-height`。内容较少时高度随内容收缩，超出上限时自动为滚动条留出空间。
- 返回 `[inner, sync, unmount]`：内容容器、尺寸重算函数与销毁函数
- 需要监听滚动、定位或复位时，用命名导出 `scrollView(inner)` 取得实际滚动节点。
