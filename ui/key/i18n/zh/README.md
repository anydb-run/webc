# 键盘输入态判断与无障碍触发

提供可编辑输入元素判定与 Enter / Space 键盘激活绑定，供自定义按钮与全局快捷键使用。

## 使用示例

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## 导出接口

- `isEditable(el)`：判断节点是否为 `INPUT`、`TEXTAREA`、`SELECT` 或可编辑区域
- `onKeyTap(el, fn)`：为非原生按钮节点绑定 `Enter` 与 `Space` 键触发并返回解绑函数
