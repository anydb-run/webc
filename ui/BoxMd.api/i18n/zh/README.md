# 按语言读取 Markdown 文档

在站点入口创建加载回调，交给阅读弹窗或注册表单。

```js
const termsLoad = markdown('/legal/$LANG/terms.md')
await BoxMd(termsLoad)
```

- `termsLoad(lang, signal)` 将地址中的 `$LANG` 替换为当前语言，通过 [net](https://webc.site/zh/ui/net) 读取正文，返回 `[文档地址, Markdown 文本]`。
- 请求失败会抛出错误。切换语言或关闭弹窗时，由弹窗中止请求。
