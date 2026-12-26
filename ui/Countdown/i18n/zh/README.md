# 圆环倒计时

黑色圆弧随时间缩短，圆心显示剩余秒数。可放在按钮文字旁，也可独立使用。

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` 返回启动函数和卸载函数。启动时立即回调，之后每秒更新一次，结束时回调 `0` 并隐藏圆环。
- `init(seconds, end?)` 接收总秒数和可选的截止时间戳（毫秒）。省略截止时间时从现在开始计时。恢复已有倒计时时传入原来的总秒数和截止时间，圆弧保留当前进度。
- 再次调用 `init` 会替换上一次计时。`init(0)` 立即结束，`unmount()` 清除计时器并移除圆环。
