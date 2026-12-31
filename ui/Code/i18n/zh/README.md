# 浅色代码展示容器与一键复制

浅色微渐变玻璃质感的代码块与单行命令框，内置 `Copy` 图标复制按钮。

## 接入要点

只展示一段文本时用 `Code(dom, text)`。语言标识和行内模式可省略。命令变化时直接调用 `setText(next)`，复制按钮会读取更新后的内容。移除代码块时调用 `unmount()` 一并清理复制交互。

## 使用示例

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## 参数与返回值

- `dom`：挂载宿主节点
- `text`：初始代码字符串，后续通过 `setText(text)` 原地更新
- `lang`：可选语言标识
- `inline`：是否启用单行紧凑命令模式，默认 `false`
- 返回 `[setText, unmount]`：内容更新函数与卸载清理函数
- 已有代码节点时，用命名导出 `codeCopy(root, code)` 为容器添加复制按钮。调用返回的清理函数可移除按钮并保留原代码。
