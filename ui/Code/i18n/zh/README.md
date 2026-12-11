# 浅色代码展示容器与一键复制

浅色微渐变玻璃质感的代码块与单行命令框，内置 `Copy` 图标复制按钮。

## 使用示例

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', {
  lang: 'sh',
  inline: true
})
```

## 参数与返回值

- `dom`：挂载宿主节点
- `textGet`：代码字符串或返回字符串的取值函数 `() => string`
- 可选配置对象 `{ lang = '', inline = false }`：语言标识与是否启用单行紧凑命令模式
- 返回 `[setText, unmount]`：内容更新函数与卸载清理函数
