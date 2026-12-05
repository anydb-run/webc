# 轻量双端虚拟叠加滚动条容器

隐藏原生滚动条并在纵横双轴绘制悬浮拖拽滑块，兼容 Web 与 Lynx `scroll-view`。

## 使用示例

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## 参数与返回值

- `dom`：外层定高或定宽宿主节点
- `axis`：滚动方向，`'v'`（纵向）或 `'h'`（横向）
- `cls`：附加样式类名
- 返回 `[inner, unmount, sync]`：内容容器、销毁函数与尺寸重算函数
