# @webc.site/lynx

无 React 的 [Lynx](https://lynxjs.org/) 底层 Element PAPI 封装与双线程多语言桥接库。

提供与 [@webc.site/web](https://www.npmjs.com/package/@webc.site/web) 签名一致的节点原语，使同一份组件代码无需框架运行层即可直接编译为 `main.lynx.bundle`。

## 使用

演示来自 [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js)：

```js
import {
  $add,
  $b,
  $cls,
  $div,
  $on,
  $txt,
  eventDispatch
} from '@webc.site/lynx'
import { pageInit, renderFlagSet } from '@webc.site/lynx/page.js'

// 将跨端计数器视图挂载到 Lynx 页面根节点
const mount = (page) => {
  let count = 0
  const box = $div('Counter'),
    btn = $b('Btn'),
    label = $div('Label')

  $txt(btn, 'Add')
  $txt(label, 'Count: 0')
  $add(box, btn, label)
  $add(page, box)

  const unTap = $on(btn, 'tap', () => {
    ++count
    $cls(box, 'Counter Active')
    $txt(label, 'Count: ' + count)
  })

  return () => {
    unTap()
  }
}

export default mount
```

主线程与后台线程启动时可分别接入 `mtsI18nBind`、`btsI18nBind` 与 `eventDispatch` 完成渲染与按需拉取：

```js
globalThis.__webcEvent = eventDispatch
```

## 接口

### 节点与事件原语

默认入口导出与 Web 端签名一致的原语集合：

- 节点创建：`$new`、`$div`、`$b`、`$btn`、`$span`、`$a`（映射至 `__CreateView` / `__CreateText` / `__CreateElement`）、`$img`（`__CreateImage`）、`$scroll`（`__CreateScrollView`）与 `$root()`
- 节点更新：`$txt(el, text)`（内部按 `WeakMap` 维护 `__CreateText` 与 `__CreateRawText` 并合入微任务刷新）、`$cls`、`$toggle(el, cls, on)`（基于 `WeakMap<Set>` 增量增删类名并同步 `__SetClasses`，返回布尔结果）、`$attr`、`$style`、`$add`、`$ins`、`$rm`
- 事件机制：`$on(el, evt, fn)` 基于令牌与回调集合多路复用 `__AddEvent`（将 `click` 映射为 `tap`）；`eventDispatch(token, evt_data)` 由全局入口转发触发已注册回调
- 占位兼容：`$esc()` 返回空操作解绑函数，便于业务无条件调用

### 页面生命周期与刷新

从 `@webc.site/lynx/page.js` 导入：

- `pageInit(page)`：记录页面根节点 `PAGE` 及 `__GetElementUniqueID` 标识
- `renderFlagSet(flag)`：标记是否处于首帧同步渲染阶段，期间不额外排队微任务刷新
- `flushSchedule()` / `flushNow()`：以微任务合并多次 DOM 原语变更，统一调用 `__FlushElementTree`

### 双线程语言包桥接

从 `@webc.site/lynx/bridge.js` 导入（常量名 `MSG_I18N_LOAD`、`MSG_I18N_DATA` 定义于 `const.js`）：

- `mtsI18nBind(onMessage, i18nApply)`：在主线程监听 `webc:i18n:data`，收到语言包后写入运行时缓存并触发页面刷新
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`：在后台线程监听 `webc:i18n:load`，按 `lang_map` 请求对应语言的紧凑 JSON 包并回传给主线程

### clipWrite

从 `@webc.site/lynx/clip.js` 导入，通过 `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` 向宿主写入剪贴板内容。

### scrollBind

从 `@webc.site/lynx/scroll.js` 导入：

- `scrollBind(root, view, _inner, bar, si, is_h = false)`：设置 `scroll-view` 滚动方向并隐藏系统滚动条，监听 `scroll` 与 `contentsizechanged` 事件同步滑块位置与透明度，返回 `[sync, unmount]`。
