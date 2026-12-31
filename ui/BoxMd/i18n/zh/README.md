# 在弹窗中阅读 Markdown

展示用户协议、帮助文档和说明页。传入加载函数，可直接使用本地正文，也可以复用站点的数据源。

```js
const termsLoad = (lang) => ['/legal/' + lang + '/terms.md', terms[lang]]
await BoxMd(termsLoad)
```

- `BoxMd(load, dom?)` 默认挂载到页面根节点，也可指定容器。弹窗只用于阅读，按 Esc 关闭最上层弹窗，恢复原焦点并返回 `false`。
- `load(lang, signal)` 返回 `[文档地址, Markdown 文本]` 或解析为该结果的 Promise。示例中的 `terms` 按语言保存正文。文档地址用于解析相对链接和图片，没有相对路径时可传空字符串。
- 首次打开时并行加载阅读界面和正文。切换语言时重新加载正文，关闭或切换语言都会中止旧任务。异步加载函数应将 `signal` 传给数据源。
- 首行一级标题显示在正文上方，长文档可滚动阅读。
- 需要手动关闭时，调用 `const [result, close] = mdDialog(load, dom)`。调用 `close()` 关闭弹窗，`await result` 等待弹窗结束。
