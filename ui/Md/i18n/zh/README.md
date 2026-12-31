# 轻量安全 Markdown 渲染组件

将 Markdown 文本渲染为无缝画布排版节点，过滤危险链接协议并内嵌 `Code` 代码块与复制按钮。

## 接入要点

传入容器和 Markdown 文本即可显示正文，代码块和复制按钮由组件挂载。若调用方已经生成静态 HTML，使用 `mdHydrate(root)` 接管代码块，避免重复渲染正文。

## 使用示例

```js
const [setMd, unmount] = Md(host, '# 标题\n\n正文内容')
```

代码文本会立即显示。遇到代码块时再加载 `Code` 和 `Copy`，等待期间右上角显示小号 `Load`。加载失败仍可手动选择文本。通过 [markdown](https://webc.site/zh/ui/markdown) 的 `mdOptions()` 创建渲染选项，传给第四个参数。调用 `setMd(next_md, next_opt)` 更新内容，卸载时调用 `unmount()`。

## 同一篇文档中的多张流程图

每张图单独写在一个 `mermaid` 代码块中。第一张图触发渲染器下载，其他图共用同一次加载。等待期间，每张图的位置都会显示 [Load](../Load/)。没有流程图的文章不会下载渲染器。

例如，下面两张图可以使用相同的节点编号，互不影响。

```mermaid
flowchart LR
  A[编辑文章] ==>|保存| B[生成页面]
```

```mermaid
graph LR
  A[打开页面] ==>|按需加载| B[显示流程图]
```

模块加载失败、图表类型不支持或图中没有节点时，保留对应的源码。更新正文或卸载组件后，旧的加载任务不会改写新内容。

## 参数与导出

- 默认导出 `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`：挂载文档容器并返回 `[setMd, unmount]`。`setMd(next_md, next_opt)` 替换正文和选项。
- `codeMount(host, code, lang)` 可自定义代码块。`host` 是代码块占位节点，`code` 是代码文本，`lang` 是围栏语言标识。返回值的第二项作为卸载函数。传入此回调会接管所有代码块，包括流程图。
- `opt` 接受 [markdown](https://webc.site/zh/ui/markdown) 的渲染选项，包括 `breaks`、`strip_h1`、`heading_ids`、`ext_blank`、`href_prefix`、`src_prefix`、`hrefResolve`、`mathRender` 和 `font_url`。
- 可选回调 `onTitle(title)` 在首次渲染和每次替换正文时同步收到首行一级标题。没有标题时收到空字符串。可直接用于更新弹窗标题。
- 若只需读取标题和元数据，从 `@webc.site/ui/markdown.js` 导入 `mdBrief`，可避免加载组件样式。
- 命名导出 `mdSplit(md_text = '')`：提取首个 `# ` 标题作为简介，返回 `[brief, body, meta]`。
- 命名导出 `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`：直接将内容渲染至指定节点并返回清理函数。
- 命名导出 `mdHydrate(root)`：为静态页面中的流程图和普通代码块分别加载渲染器和复制按钮。返回的卸载函数会恢复原始节点。
