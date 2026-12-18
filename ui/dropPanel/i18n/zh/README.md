# 在触发按钮附近展开浮层并管理关闭时机

供 Select、SelectSearch、DropMenu 和 InputDate 复用。搭配 Lg 的 LgPanel 样式统一边框、圆角、背景与阴影。浮层使用浏览器顶层，避免被滚动容器裁切。调用方负责内容、角色、触发事件和打开后的焦点。

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root` 包含触发按钮 `trigger` 和浮层 `menu`。第四个参数可指定定位元素，默认用按钮。
- 第五个参数 `fit(menu, width, height)` 可按外层行的宽度和可用高度调整网格大小，优先在上方显示。
- `isOpen()` 查询状态。触发元素的 `aria-expanded` 表示展开状态，浮层样式可用 `:popover-open` 选择。`position()` 在内容变化后重新定位。
- `close()` 收起，`dismiss()` 同时把焦点还给按钮。按 Esc 等同于 `dismiss()`。点击外部、焦点移出、滚动外层或调整窗口大小时收起。
- `unmount()` 收起并清理监听，节点由调用方移除。
