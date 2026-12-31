# 极简原生 Web DOM 原语库

零第三方依赖的浏览器原生 DOM 操作、事件绑定与幂等清理工具集，替代手写样板代码并兼容无头 DOM 测试。

## 接入要点

创建节点后，用 `$on` 保存每个事件的解绑函数。用 `$un(un_li, onDone)` 将它们合成一个卸载函数，执行时按逆序释放，再调用 `onDone`。需要替换局部视图时，`$unClear(un_li)` 只清空当前列表，之后仍可继续收集。

## 使用示例

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, '确定')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## 导出接口

- 节点创建：`$new(tag, cls)`、`$svg(tag)`、`$div(cls)`、`$b(cls)`、`$btn(cls)`（自动设置 `type="button"`）、`$span(cls)`、`$a(cls)`、`$img(cls)`、`$scroll(cls)`
- 节点读写：`$txt(el, text)`、`$cls(el, cls)`、`$toggle(el, cls, on)`、`$attr(el, key, val)`、`$get(el, key)`、`$has(el, cls)`、`$one(root, cls)`、`$find(root, cls)`、`$style(el, obj)`
- 树形操作：`$add(parent, ...children)`、`$ins(parent, child, ref)`、`$rm(el)`、`$clear(el)`、`$root()`
- 事件与清理：`$on(el, evt, fn, opt)`（支持 `tap -> click` 映射与被动滚动监听）、`$hub(target, evt, fn)`（基于 `WeakMap + Set` 按目标事件共享单一原生监听并在归零时自动解绑）、`$esc(fn)`、`un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` 返回可重复调用的卸载函数。首次卸载先逆序执行清理函数，再移除根节点。
- `$trimChildren(el, count)` 保留前 `count` 个子元素，移除多余的尾部元素。列表更新后可复用已有节点。
- `$onEsc(el, close, enabled?)` 在释放 Esc 时阻止冒泡并调用 `close()`，输入法组字期间忽略。传入判断函数时仅在 `enabled()` 为真时处理，其他情况让外层继续响应。返回解绑函数。
- 从 `dom/resize.js` 默认导入 `resizeBind`。`resizeBind(resize, ...el_li)` 用同一个 `ResizeObserver` 监听多个节点，返回断开监听的函数。
- 从 `dom/resize.js` 命名导入 `watchLayout`。`watchLayout(onChange, ...el_li)` 同时监听元素尺寸变化与 `document.fonts` 加载完成事件，返回幂等清理函数。
- 从 `dom/detach.js` 命名导入 `onDetach` 与 `onLeave`。`onDetach(el, onRemove)` 通过共享懒加载 `MutationObserver` 在已挂载节点脱离文档时回调一次；`onLeave(el, onRemove)` 合并节点卸载与非 BFCache 页面 `pagehide`，保证仅触发一次。

## 滚动、等待与分层关闭

从 `dom/anchor.js` 导入 `headingFocus(title)`，翻篇或跳转分组后将焦点移到标题。标题不会加入 Tab 顺序，滚动位置仍由路由控制。`anchorScroll(target)` 在系统开启减弱动态效果时直接定位。

- 从 `dom/point.js` 默认导入 `pointOn`。`pointOn(document, fn)` 订阅全页指针移动。传入元素代替 `document` 可只接收该元素及子节点上的移动。全页共用同一输入源。支持原始指针更新时只监听一次，其他环境由共享层统一转换鼠标和触摸输入。回调读取同一份坐标、指针编号、类型和目标元素。调用返回的函数取消订阅，最后一位订阅者退出时解除监听。
- `$lang(el)` 读取自身或最近祖先的语言标签。没有声明或标签为空时返回 `undefined`，适合传给分词器。
- `$pointX(rect, event, width = 1)` 和 `$pointY(rect, event, height = 1)` 直接使用已测量的矩形，单独返回横向或纵向坐标，不再次读取布局。
- `$point(el, event, width = 1, height = 1)` 将指针位置换算成元素内的 `[x, y]`。默认返回相对位置，传入原图宽高可得到图像坐标。保留小数和越界值，便于拖动时连续计算。
- `$motionReduce()` 返回系统「减少动态效果」偏好的媒体查询对象。读取 `.matches` 获取当前设置，监听 `change` 响应变化。环境缺少 `matchMedia` 时返回 `undefined`。
- `$reveal(view, item, block = 'nearest')` 只滚动指定的纵向容器，让当前选项进入可视区域。传入 `'center'` 可将选项居中。适用于菜单、搜索结果和下拉列表。
- `$busy(el, active)` 设置或移除 `aria-busy`。`$loadBox(host, target?)` 在宿主内添加 [Load](https://webc.site/zh/ui/Load) 等待动画，返回占位节点。默认标记占位节点为忙碌，传入 `target` 时改为标记该容器。加载结束时移除占位节点，并用 `$busy(target, false)` 清除外层容器的状态。
- `$loadWait(task, signal)` 在等待弹窗模块时显示悬浮的 `Load`，并返回原任务的结果。使用前导入 `../Load/_.js`。任务结束或收到取消信号时移除动画。动态导入仍会完成，挂载前应检查 `signal.aborted`。
- 从 `dom/layer.js` 默认导入 `layerBind`。浮层打开时调用 `layerBind(mask, close)`，关闭或卸载时执行返回的清理函数。[Box](https://webc.site/zh/ui/Box) 和 [Side](https://webc.site/zh/ui/Side) 共用关闭顺序，Esc 每次只处理最后打开的浮层。省略 `close` 可锁定该层，避免误关下层。
