# 动画进度与缓动

在同一条时间轴上计算字形、位置和透明度。按需导入函数即可，无需画布或图形设备。

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` 把数值限制在 0 到 1。对这个范围内的值调用 `smooth(x)`，可让变化在两端放慢。
- `progress(x, start, end)` 返回限制在 0 到 1 的线性进度。`ramp` 参数相同，返回平滑进度。交换起止值即可倒放。两者相等时，进度在该时刻从 0 直接变为 1。
- `press(x, start, end, power = 2.2)` 返回幂次加速压合进度，初段缓启、末段加速落位。`power` 越大，撞击贴合前越干脆。
- `settle(t, damping = 18, freq = 34)` 返回接触时刻后的阻尼正弦冲击脉冲。`t <= 0` 时返回 0，适合叠加落位微沉或回弹。
- `mix(a, b, u)` 按比例插值。比例超出 0 到 1 时沿原方向延伸。
- `follow(from, to, rate, dt, eps = 0)` 按经过的秒数 `dt` 指数靠近目标。正数 `rate` 越大，跟随越快。传入正数 `eps` 后，剩余距离小于该值时直接返回目标，便于停止刷新。
- `TURN` 表示一整圈的弧度。

函数不保存播放状态，不创建计时器，无需卸载。
