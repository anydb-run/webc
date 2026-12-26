# 居中压印渐变标题头

用于页面顶部的居中大标题与副标题组合，通过 `background-clip: text` 与 Crisp 内阴影实现清晰的雕版质感。

## 接入要点

挂载后调用 `init(title, brief?)` 同步设置标题与副标题。省略第二项时清空副标题。切换语言时保留原节点，页面销毁时调用 `unmount()`。

## 使用示例

```js
const [init, unmount] = H1(host)
init('WebC', '极简跨端组件库')
```

## 参数与返回值

- `dom`：挂载宿主节点
- `title`：主标题文本
- `brief`：副标题文本
- 返回 `[init, unmount]`，用于更新内容和卸载组件
