# 轻量虚拟叠加滚动条容器

隐藏原生滚动条并在纵横双轴绘制悬浮拖拽滑块。

## 使用示例

```js
const [inner, sync, unmount] = Scroll(container)
$add(inner, $div('Content'))
sync()
```

## 参数与返回值

- `dom`：外层定高或定宽宿主节点
- 可选配置对象 `{ axis = 'v', cls = '' }`：滚动方向 `'v'`（纵向）或 `'h'`（横向），以及附加样式类名
- 返回 `[inner, sync, unmount]`：内容容器、尺寸重算函数与销毁函数
