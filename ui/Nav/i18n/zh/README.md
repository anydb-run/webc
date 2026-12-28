# 透明悬浮吸顶导航栏

透明无边框的双侧插槽导航条，共享 `Lg` 布局令牌 `--w-max` 与 `--pad-x` 与下方内容左右对齐，支持随滚动容器下滑自动收起、上滑浮出，并导出基于 `rx.hook(true)` 的 `[onNav, navEmit]` 供整页联动 `--nav-top` 等外部状态。

## 接入要点

`dom` 用来放导航，`scroll_view` 是实际发生滚动的容器。把左、右侧内容分别挂到返回的两个节点上。可选的 `onState(hidden, floated)` 接收显隐和悬浮状态。页面卸载时分别清理子组件、外部订阅和导航。

## 使用示例

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## 参数与导出

- 默认导出 `Nav(dom, scroll_view, onState)`：挂载左右插槽与滚动显隐监听，返回 `[left, right, unmount]`
- 命名导出 `navBind(root, scroll_view, onState)`、`onNav(fn)`、`navEmit(hide, floated)`：绑定已有导航节点并共享显隐状态通知
