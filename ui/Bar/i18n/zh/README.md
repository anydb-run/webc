# 延迟显现的顶部刷新进度条（支持单例幂等与并发计数）

在视口顶部显示延迟显现的加载进度条，默认延迟 200 毫秒以避开快速请求闪烁，多次并发调用自动合并为同一条进度条。

## 使用示例

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## 参数与导出

- `barStart(delay_ms = 200, host = null)`：启动一次加载计数并返回幂等 `done()` 结束函数，重复调用 `done()` 安全
- `barRun(fn, delay_ms = 200, host = null)`：包装异步任务自动启停进度条并返回任务结果
- `barDone(host)`：强制完成并清除指定宿主上的进度条
- `delay_ms`：延迟显现毫秒数，`0` 表示立即显现
- `host`：挂载容器节点，默认 `document.body`
- 默认导出同 `barStart`
