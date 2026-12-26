# 在弹窗中阅读 Markdown

运行 `webc add BoxMd`，用于展示用户协议、帮助文档和说明页。调用时传入 Markdown 文件地址。

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` 复用 [Box](https://webc.site/zh/ui/Box) 和 [Md](https://webc.site/zh/ui/Md)。默认挂载到页面根节点，关闭时恢复原焦点，`await BoxMd(url)` 得到 `false`。弹窗只用于阅读，关闭不会提交同意记录。

- 组件用 `GET` 请求文档地址，服务端成功时直接返回 Markdown 文本。组件通过 `Response.text()` 读取正文，网络异常或非 2xx 响应会显示重试按钮。
- 地址中的 `$LANG` 会替换为当前语言，例如 `/legal/zh/terms.md`。弹窗内切换语言时重新加载，旧请求会中止。
- 文档的首行一级标题显示在正文上方。相对链接和图片以文档目录为基准。
- 弹窗最高占视口高度的 76%，正文滚动区最高占 68%。短文档按内容收缩，长文档通过 [Scroll](https://webc.site/zh/ui/Scroll) 的虚拟滚动条滚动，支持拖动、滚轮和触摸。
- 打开弹窗时立即显示 [Load](https://webc.site/zh/ui/Load)，同时请求文档并按需加载渲染和滚动组件。加载失败时可以重试。按 `Esc` 只关闭最上层弹窗。需要手动关闭时使用命名导出 `mdDialog(url, dom?)`，返回 `[result, close]`。调用 `close()` 关闭弹窗，`await result` 等待弹窗结束。
