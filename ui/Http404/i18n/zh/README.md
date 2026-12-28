# 404 错误页组件

居中的 404 提示与液态玻璃小幽灵交互组件，包含眼球跟随、愤怒激光发射与点击爆炸重生彩蛋，支持通过 `setHref` 与 `$i18n` 原地切换目标地址和语言。

## 接入要点

静态站点传入首页地址即可。单页应用需要接管返回操作时，提供 `onHome(href, event)`。切换语言后调用 `setHref(next)`，回调会收到新地址。离开错误页时调用 `unmount()`。

## 使用示例

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## 参数与返回值

- `dom`：挂载目标容器元素
- `home_href`：返回主页链接地址，默认 `'/'`
- `onHome(href, event)`：可选拦截返回按钮点击的回调（常用于 PJAX 跳转）
- 返回值 `[setHref, unmount]`：`setHref(next_href)` 更新返回按钮链接，`unmount()` 清理动画循环、激光/画布层并销毁组件
