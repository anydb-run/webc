# 点击元素外部监听

监听页面点击事件，当点击目标不在指定根节点内部时触发回调，适用于浮层、下拉菜单收起。

## 使用示例

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## 参数与返回值

- `root`：边界容器节点，内部点击不会触发回调
- `fn(event)`：点击外部区域时触发的回调函数
- 返回清理函数，用于移除全局点击监听
