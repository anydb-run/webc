# 居中压印渐变标题头

用于页面顶部的居中大标题与副标题组合，通过 `background-clip: text` 与 Crisp 内阴影实现清晰的雕版质感。

## 使用示例

```js
const [setTitle, setBrief, unmount] = H1(host, {
  title: 'WebC',
  brief: '极简跨端组件库'
})
```

## 参数与返回值

- `dom`：挂载宿主节点
- 可选配置对象 `{ title = '', brief = '' }`：主标题与副标题文本
- 返回 `[setTitle, setBrief, unmount]`：标题更新、简介更新与卸载清理函数
