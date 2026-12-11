# 滚动下滑隐藏上滑显示

监听滚动容器方向，带防抖阈值地触发导航栏或悬浮工具条收起与显示状态。

## 使用示例

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## 参数与返回值

- `scroll_view`：滚动监听容器元素
- `onChange(hide)`：状态变化回调，下滑隐藏传 `true`，上滑显示传 `false`
- 可选配置对象 `{ offset = 48, delta = 6 }`：顶部安全阈值与防抖步长阈值，过滤微小抖动避免频繁闪烁
- 返回清理函数 `unmount()`，用于解绑滚动监听
