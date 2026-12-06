# 居中金属渐变标题头

用于页面顶部的居中大标题与副标题组合，带细腻的金属质感渐变与轻字重简介排版。

## 使用示例

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', '极简跨端组件库')
```

## 参数与返回值

- `dom`：挂载宿主节点
- `title`：主标题文本
- `brief`：副标题文本
- 返回 `[setTitle, setBrief, unmount]`：标题更新、简介更新与卸载清理函数
