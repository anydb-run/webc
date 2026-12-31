# 文本字号自适应

使用离屏画布测量和动态规划断行，在零 DOM 回流前提下自动计算最均衡且贴合容器宽度的字号。

## 接入要点

默认导出 `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`。返回 `[sync, stop]`。传入 `prop` 时写入指定 CSS 变量（例如 `'--hero-size'`），省略时直接写入 `fontSize`。

组件在挂载时立即计算一次，并复用 `dom/resize.js` 的 `watchLayout` 同时监听 `ResizeObserver`、`document.fonts.ready` 与 `loadingdone`；文字或语言切换后调用 `sync()` 刷新。内容为空或容器宽度为 `0` 时跳过更新。调用 `stop()` 会断开监听并清除写入的内联样式或变量。

纯算法入口 `ui/textFit/fit.js` 不依赖 DOM，可单独导入并在测试或构建期复用。

## 使用示例

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// 文案变化后手动触发
sync()
// 卸载时清理
stop()
```

## 参数与返回值

- `el`：需要自适应字号的文本元素
- `min_size = 16`：最小字号（px）
- `max_size = 26`：最大字号（px）
- `prop = ''`：目标 CSS 变量名，为空则写入 `el.style.fontSize`
- `max_lines = 4`：允许的最大行数
- 返回 `[sync, stop]`：手动重算函数与幂等清理函数
