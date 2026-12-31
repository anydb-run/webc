# 键盘输入态判断与无障碍触发

提供可编辑输入元素判定与 Enter / Space 键盘激活绑定，供自定义按钮与全局快捷键使用。

## 接入要点

为自定义控件接入键盘激活时，用 `onKeyTap(el, fn)` 绑定 Enter 和空格键，卸载时执行返回的解绑函数。原生按钮已有键盘激活行为。页面快捷键可以先用 `isEditable(event.target)` 排除文本输入。

## 使用示例

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## 导出接口

- `isEditable(el)`：判断节点是否为 `INPUT`、`TEXTAREA`、`SELECT` 或可编辑区域
- `onKeyTap(el, fn)`：为非原生按钮节点绑定 `Enter` 与 `Space` 键触发并返回解绑函数

## 列表、网格与标签页

- `verticalStep(event)` 按上键返回 `-1`，按下键返回 `1`。
- `horizontalStep(event, root?)` 根据阅读方向处理左右键。默认使用文档方向，传入容器时按容器的实际排版方向判断。
- 两个函数只阻止对应方向键的默认行为。其他按键、输入法组字期间的按键和已经处理的事件都返回 `0`。
- `cycleIndex(index, delta, size)` 按步长 `1` 或 `-1` 在列表两端循环。未选择时从首项或末项开始，空列表返回 `-1`。
