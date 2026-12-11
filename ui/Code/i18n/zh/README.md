# 浅色代码展示容器与一键复制

浅色微渐变玻璃质感的代码块与单行命令框，内置 `Copy` 图标复制按钮。

## 使用示例

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## 参数与返回值

- `dom`：挂载宿主节点
- `textGet`：代码字符串或返回字符串的取值函数 `() => string`
- `lang`：可选语言标识
- `inline`：是否启用单行紧凑命令模式，默认 `false`
- 返回 `[setText, unmount]`：内容更新函数与卸载清理函数
