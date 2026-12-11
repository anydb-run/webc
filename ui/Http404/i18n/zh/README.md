# 404 错误页组件

居中的 404 提示与液态玻璃小幽灵交互组件，包含眼球跟随、愤怒激光发射与点击爆炸重生彩蛋，支持通过 `setHref` 与 `$i18n` 原地切换目标地址和语言。

## 使用示例

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, {
  home_href: '/zh/',
  onHome: (href) => {
    history.pushState(null, '', href)
  }
})
```

## 参数与返回值

- `dom`：挂载目标容器元素
- 可选配置对象 `{ home_href = '/', onHome = null }`：返回主页地址与返回按钮点击回调（常用于 PJAX 跳转）
- 返回值 `[setHref, unmount]`：`setHref(next_href)` 更新返回按钮链接，`unmount()` 清理动画循环、激光/画布层并销毁组件
