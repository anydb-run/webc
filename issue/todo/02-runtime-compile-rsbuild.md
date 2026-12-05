# 阶段 2：双端核心运行时、AST 编译器与 Rsbuild 插件

本阶段目标是在 `/Users/z/rs/any/webc` 搭建核心框架子包，先在 Web 端跑通极轻量原生 DOM 运行时、`$i18n` AST 编译器、无刷新语言切换与单组件 Rsbuild 热更新开发闭环。

## 1. 组件编写规范与挂载契约

组件源码位于独立文件夹 `ui/<Comp>/_.js`，放弃 Svelte 与 `<c-xxx>` 自定义标签，严格遵循 `skill/js.md`（零 `class`、纯函数）：

- 函数签名：`export default (dom, ...arg_li) => unmount`
  - 接收外部传入的宿主容器节点 `dom`（Web 端为 DOM 元素，Lynx 端为 Element PAPI 节点）以及数据/回调参数
  - 挂载时自动为组件根节点加上组件命名空间 class（如 `Copy`），样式外置到同级 `_.styl`
  - 返回单一的卸载清理函数 `unmount`（内部汇总解除事件监听与 `$i18n` 订阅）；若无副作用可返回空函数或 `undefined`
- 示例组件源码（`ui/Copy/_.js`）：

```js
import './_.styl'
import { $add, $b, $cls, $div, $on, $txt } from '@webc.site/web'
import { $i18n } from '@webc.site/i18n'

const C_ROOT = 'Copy',
  C_DONE = 'Done'

// Mount Copy widget into dom and return cleanup callback
export default (dom, targetGet) => {
  const root = $div(),
    btn = $b('BtnIco'),
    tip = $div('Tip')

  $cls(root, C_ROOT)
  $add(root, btn, tip)
  $add(dom, root)

  let timer,
    txt_copy = '',
    txt_done = ''

  const un_lang = $i18n((copy, done) => {
      txt_copy = copy
      txt_done = done
      $txt(tip, txt_copy)
    }),
    onClick = () => {
      const val = targetGet?.() ?? ''
      if (!val) return
      $cls(root, C_ROOT + ' ' + C_DONE)
      $txt(tip, txt_done)
      clearTimeout(timer)
      timer = setTimeout(() => {
        $cls(root, C_ROOT)
        $txt(tip, txt_copy)
      }, 2000)
    },
    un_click = $on(btn, 'tap', onClick)

  return () => {
    un_lang()
    un_click()
    clearTimeout(timer)
  }
}
```

说明：编译阶段在 Lynx 环境下会将 `@webc.site/web` 通过 Rsbuild `resolve.alias` 替换为 `@webc.site/lynx`，组件源码本身不写双端分支。

## 2. `@webc.site/web` 统一 `$` 前缀原语

所有元素创建与操作统一使用 `$` 前缀纯函数，与 `$i18n` 保持一致，Web 端实现直连原生 DOM，零虚拟 DOM 开销：

- 节点创建（可选传入初始 `className`）：
  - `$new(tag, cls)`：`document.createElement(tag)` 并设置 `className`
  - `$div(cls)`、`$b(cls)`、`$span(cls)`、`$a(cls)`、`$img(cls)`、`$scroll(cls)`：对应语义化轻量封装，在 Lynx 端直接映射为对应专属 Element PAPI 创建函数（如 `__CreateView`、`__CreateText`、`__CreateImage`、`__CreateScrollView`）
- 文本与属性操作：
  - `$txt(el, text)`：更新节点文本（Web 端设 `el.textContent = text`；Lynx 端自动维护内部 `<text>`/`<raw-text>` 节点）
  - `$cls(el, cls)`：设置 class 列表（覆盖式，等价 `el.className = cls`）
  - `$attr(el, key, val)`：设置元素属性
  - `$style(el, style_obj)`：设置内联样式对象
- 树操作与事件：
  - `$add(parent, ...child_li)`：追加子节点
  - `$ins(parent, child, ref)`：在 `ref` 之前插入子节点
  - `$rm(parent, child)`：移除子节点
  - `$on(el, evt, fn)`：绑定事件并返回 `() => void` 退订函数（统一常用事件名，如 `'tap'` 在 Web 端映射为 `'click'`，在 Lynx 端映射为 `'bindEvent'` + `'tap'`）

## 3. `@webc.site/compile` 极简 AST 编译器

基于 `oxc-parser` 与 `magic-string` 编写纯 JS/Bun 编译模块，不绑定任何打包器，供 Rsbuild loader 或独立脚本调用：

- 职责严格聚焦（不碰响应式、不改写 `$new`/`$b` 节点原语）：
  1. 解析模块 AST，识别所有 `$i18n((param1, param2, ...) => body)` 调用
  2. 收集形参列表 `param_li`（禁止解构/剩余参数等非法形式），校验对应组件 `i18n/<src_lang>/_.nt` 中是否存在这些 key，不存在则在编译期直接报错并指出文件路径与行列号
  3. 依据编译模式（`dev` 或 `prod`）查表获取该组件的 `comp_id`（开发模式下为组件相对路径标识或临时编号，生产模式下为 Rust `compileNt` 生成的确定性桶号）以及每个形参对应的数字下标 `idx`
  4. 将回调函数体中所有对形参标识符的引用（`copy`、`welcome` 等，注意避开同作用域遮蔽的局部变量和成员属性名）精准替换为 `l[idx]`
  5. 将 `$i18n(...)` 调用改写为运行时绑定函数调用：
     - 生产模式：`i18nReg(comp_id, (l) => ...)`（从集中加载的单语言分桶文件读取 `dict[comp_id]`）
     - 开发模式：`i18nDev(comp_rel, (l) => ...)`（按需拉取该组件对应语言的开发语言包）
- 编译器改写效果示例：

```js
// Before (source)
$i18n((copy, welcome) => {
  $txt(btn, copy)
  $txt(msg, welcome(user_name, total))
})

// After (prod compiled)
i18nReg(0, (l) => {
  $txt(btn, l[0])
  $txt(msg, l[1](user_name, total))
})
```

说明：当某个组件挂载到 Lynx 目标且使用数组片段模板时，运行期 `i18nReg` 会自动把纯数组模板 `[ '你好 ', 0, '，你有 ', 1 ]` 包装成 `(...arg_li) => ...` 调用，组件源码写法完全不用改变。

## 4. `@webc.site/i18n` 运行时语言状态与无刷新切换

沿用并简化 `webc.site/src/js/i18n.js` 与 `fetchLang.js` 的实时广播架构：

- 全局状态与跨标签同步：
  - `export let LANG, LANG_CODE`：当前语言序号与代码
  - `langSet(code)`：更新当前语言（Web 端同步写入 `localStorage` 并通过 `BroadcastChannel` 跨标签广播；Lynx 端同步通知后台线程）
  - `onLang(fn)`：注册监听；`langSet` 触发后向所有在屏挂载组件的订阅回调派发新词条数据，组件无需刷新页面即时重写文本节点，卸载时调用返回的退订函数释放引用
- 双模式加载策略：
  - 开发模式（`i18nDev`）：维护 `Map<comp_key + ':' + lang, Promise<Array>>` 缓存，只加载当前页面实际渲染到的组件语言包；组件目录的 `_.nt` 变更时仅使对应组件缓存失效并热更新重绘
  - 生产模式（`i18nReg`）：通过注入的 `LANG_MAP`（`{ [lang]: '<hash><suffix>' }` 或完整 S3 URL）按需加载唯一一个合并后的语言包文件，缓存整包数组 `dict_li`；当切换语言时，只需一次网络请求拉取目标语言的单一合并文件，所有已挂载组件同步按各自的 `comp_id` 取 `dict_li[comp_id]` 刷新视图

## 5. `@webc.site/rx` 可选响应式绑定库

按照讨论边界，响应式能力不放入编译器，拆分为独立纯函数包，按需引入：

- 仅提供 3 个极简原语（零 `class`、零 Proxy 魔法）：
  - `val(init)`：返回 `[get, set, sub]` 或可调用闭包信号，读写显式、利于树摇与体积压缩
  - `calc(dep_li, fn)`：派生计算值，自动汇总依赖退订函数
  - `bind(src, fn)`：将响应式变化绑定到 `$txt`、`$cls`、`$attr` 等命令式更新上，返回单一卸载函数方便并入组件 `return () => ...`

## 6. `@webc.site/rsbuild` 双环境构建与 Stylus 管线

全部基于 Lynx 同源的 `@rsbuild/core` 生态，提供统一插件 `pluginWebc(opt)`：

- 双环境配置（`environments: { web, lynx }`）：
  - `web` 环境：Rsbuild 标准浏览器输出（直接输出极小原生 DOM JS + CSS，不用 `@lynx-js/web-core` 容器壳），alias 将公共组件虚拟路径或底层原语指向 `@webc.site/web`
  - `lynx` 环境：接入 `@lynx-js/rsbuild-plugin` 的 `pluginLynx()`（Direct Element PAPI 模式，详见 [04-lynx-runtime.md](file:///Users/z/rs/any/webc/issue/todo/04-lynx-runtime.md)），alias 指向 `@webc.site/lynx`
- Stylus 与根命名空间集成：
  - 注册 `@rsbuild/plugin-stylus` 处理组件级 `_.styl`
  - 提供编译期校验或可选作用域检查：确保组件 `_.styl` 顶层选择器归属组件根 class（如 `.Copy`），避免污染全局，同时兼容 Lynx 的选择器子集规范
- 开发虚拟路由（参考原 `@webc.site/cli/src/vite/i18n.js`）：
  - 在 `webc dev` 阶段拦截虚拟语言包请求 `/_i18n/<comp>/<lang>.js`，实时调用阶段 1 的 napi `compileNt` 编译组件 `_.nt` 返回，改完 `.nt` 秒级更新
- 延伸文档：多端构建拓扑与产物结构见 [05-build-and-package.md](file:///Users/z/rs/any/webc/issue/todo/05-build-and-package.md)，多端开发热重载与调试链路见 [06-dev-and-debug.md](file:///Users/z/rs/any/webc/issue/todo/06-dev-and-debug.md)
