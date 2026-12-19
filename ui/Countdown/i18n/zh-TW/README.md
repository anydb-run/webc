# 圓環倒數計時

黑色圓弧隨時間縮短，圓心顯示剩餘秒數。可放在按鈕文字旁，也可獨立使用。

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` 傳回啟動函數與解除安裝函數。啟動時立即回調，之後每秒更新一次，結束時回調 `0` 並隱藏圓環。
- `init(seconds, end?)` 接收總秒數與可選的截止時間戳（毫秒）。省略截止時間時從現在開始計時。恢復已有倒數計時時傳入原來的總秒數與截止時間，圓弧保留目前進度。
- 再次呼叫 `init` 會取代上一次計時。`init(0)` 立即結束，`unmount()` 清除計時器並移除圓環。
