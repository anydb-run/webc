# Bar

顶部延迟刷新进度条组件，用于路由切换与异步加载反馈。

## 特性

- 默认延迟 `200ms` 才显现，快网速下零闪烁打扰
- 按宿主容器全局单例管理，并发多次调用自动引用计数，永不出现多条重叠
- 返回的 `done()` 句柄幂等，重复调用安全
- 指数渐近推进配合流光微光动画，完成时平滑拉满至 100% 后淡出
- 仅动画 `transform` 与 `opacity`，零布局回流，兼容 `prefers-reduced-motion`

## 接口

- `BAR_DELAY = 1`：延迟显现毫秒数（默认 `200`）
- `BAR_HOST = 2`：挂载容器（默认 `document.body`）
- `barStart(opt_li = []) => done`：启动一次任务并返回幂等结束函数
- `barRun(fn, opt_li = []) => Promise`：包装异步函数自动启停进度条
- `barDone(host = null)`：强制完成并清理当前进度条

## 示例

```js
import { BAR_DELAY, barRun, barStart } from './ui/Bar/_.js'

const done = barStart([[BAR_DELAY, 200]])
try {
  await fetch('/data')
} finally {
  done()
}

await barRun(() => fetch('/data'))
```
