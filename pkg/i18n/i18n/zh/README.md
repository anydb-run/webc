# @webc.site/i18n

跨 Web 与 [Lynx](https://lynxjs.org/) 的轻量多语言运行时状态管理与按需加载器。

通过 `globalThis[Symbol.for('webc:i18n')]` 共享实时状态总线，确保多个在线导入组件或混合加载实例在当前标签页实时同步语言切换，并可通过 `BroadcastChannel` 同步至同源其他标签页。

## 使用

演示来自 [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js)：

```js
import {
  LANG,
  i18nReg,
  i18nReset,
  langConf,
  langSet,
  onLang
} from '@webc.site/i18n'

const PACKS = {
    zh: [['欢迎使用', ['你好，', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// 配置支持语言、初始语言及异步语言包加载器
langConf({
  lang_li: ['zh', 'en'],
  lang: 'zh',
  prod_load: async (code) => PACKS[code]
})

const unWatch = onLang((code) => console.log('lang:', code)),
  unComp = i18nReg(0, ([title, greet]) => {
    console.log(LANG, '->', title, '|', greet('WebC'))
  })

await tick()
// 切换语言后自动拉取目标语言包并重跑激活的组件回调
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## 接口

### 状态变量

- `LANG`：只读导出当前生效语言代码
- `LANG_LI`：只读导出配置中的全部可用语言列表

### langConf

`langConf(opts)` 初始化或更新运行时配置，接受具名配置对象：

- `lang_li`：可用语言代码数组
- `lang`：强制指定的初始语言；省略时依次读取 `localStorage.L`、`lang_li[0]` 或回退 `'zh'`
- `from_lang`：回退源语言代码
- `lang_map`：语言代码到生产语言包地址的映射对象
- `base`：生产包相对路径前缀，默认 `'/'`
- `dev_base`：开发态按组件拉取路径前缀，默认 `'/_i18n/'`
- `prod_load` / `dev_load`：自定义异步加载器，适合跨线程桥接或内存测试

### langSet

`langSet(code)` 切换当前语言，更新本地存储并通过 `BroadcastChannel('webc:lang')` 同步至同源其他标签页，随后通知全部订阅者。

### onLang

`onLang(fn)` 注册全局语言变化回调；若 `LANG` 已初始化会立即执行一次，并返回解绑函数。

### $i18n

编译期占位标记函数。未经 [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) 改写而在运行期直接调用时会抛出异常。

### 编译产物运行时接口

下列函数由编译插件或独立组件打包器自动生成调用：

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`：面向独立导出与在线 URL 组件的自包含按需加载绑定；未显式调用 `langConf` 时依次从 `localStorage.L`、`navigator.language` 与 `from_lang` 匹配初始语言，按 `new URL(base_rel + lang + '.js', meta_url)` 加载并缓存语言包
- `i18nReg(comp_id, apply)`：生产整包模式绑定组件 ID，拉取整包后以 `bundle_li[comp_id]` 调用 `apply`，带请求序号防并发乱序覆盖
- `i18nDev(comp_key, apply)`：开发模式按 `comp_key` 拉取单组件词条，并注册版本号刷新钩子
- `i18nDevDrop(comp_key)`：开发模式下自增组件版本号、清除该组件缓存并立即重拉当前词条
- `devUrl(comp_key, code)`：计算带 `?v=` 缓存破除参数的开发包请求 URL
- `i18nApply(code, bundle_li)`：由 Lynx 主线程接收后台传来的数据后注入生产缓存并应用语言
- `i18nReset()`：重置运行时缓存、关闭 `BroadcastChannel` 并清空订阅与配置状态，供单元测试隔离使用

### tplBind

从 `@webc.site/i18n/tpl.js` 导入：

- `tplBind(entry_li)`：将 Lynx 紧凑片段数组（普通整数表示原始参数插值下标，单元素数组 `[idx]` 表示 HTML 转义插值）绑定为可调用字符串或闭包函数。
