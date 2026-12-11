# 轻量安全 Markdown 渲染组件

将 Markdown 文本渲染为无缝画布排版节点，过滤危险链接协议并内嵌 `Code` 代码块与复制按钮。

## 使用示例

```js
const [setMd, unmount] = Md(host, '# 标题\n\n正文内容')
```

## 参数与导出

- 默认导出 `Md(dom, md_text, { codeMount, conf_li })`：挂载文档容器并返回 `[setMd, unmount]`
- 命名导出 `mdSplit(md_text)`：提取首行 `# ` 作为简介，返回 `[brief, body]`
- 命名导出 `mdRender(host, md_text, { codeMount, conf_li })`：直接将内容渲染至指定节点并返回清理函数
- 命名导出 `mdHydrate(root)`：为静态渲染的 `pre.MdCode` 代码块自动包裹容器并挂载 `Copy` 复制按钮，返回卸载函数
