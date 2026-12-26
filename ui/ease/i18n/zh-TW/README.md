# 動畫進度與緩動

在同一條時間軸上計算字形、位置和透明度。按需匯入函式即可，無需畫布或圖形裝置。

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` 把數值限制在 0 到 1。對這個範圍內的值呼叫 `smooth(x)`，可讓變化在兩端減慢。
- `progress(x, start, end)` 回傳限制在 0 到 1 的線性進度。`ramp` 參數相同，回傳平滑進度。交換起訖值即可倒放。兩者相等時，進度在該時刻從 0 直接變為 1。
- `press(x, start, end, power = 2.2)` 返回幂次加速壓合進度，初段緩啟、末段加速落位。`power` 越大，撞擊貼合前越乾脆。
- `settle(t, damping = 18, freq = 34)` 返回接觸時刻後的阻尼正弦衝擊脈衝。`t <= 0` 時返回 0，適合疊加落位微沉或回彈。
- `mix(a, b, u)` 按比例插值。比例超出 0 到 1 時沿原方向延伸。
- `follow(from, to, rate, dt, eps = 0)` 按經過的秒數 `dt` 指數靠近目標。正數 `rate` 越大，跟隨越快。傳入正數 `eps` 後，剩餘距離小於該值時直接回傳目標，便於停止更新。
- `TURN` 表示一整圈的弧度。

函式不保存播放狀態，不建立計時器，無需卸載。
