# 按需加载词典，切换语言时原地更新组件

组件通过 `$i18n` 订阅文案。多个组件共享当前语言，同源标签页通过 `BroadcastChannel` 同步。需要语言选择按钮时搭配 [I18n](../../../I18n/i18n/zh/README.md) 使用。

## 切换语言

WebC 站点和独立预览会自动初始化。自行组装应用时，在挂载组件之前设置语言列表和源语言。省略第三个参数时，`init` 自动检测初始语言。

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- 应用退出时先调用 `un()` 取消自己的订阅，再调用 `unLang()` 关闭跨标签页通道、清理缓存并停止词典绑定。重复初始化后，旧的清理函数不会关闭新实例。
- `init(lang_li, source, initial?)`：设置可用语言列表和源语言，`initial` 省略时自动检测，返回清理函数。无参数调用会停止监听、关闭通道并清空缓存。
- `LANG` 和 `LANG_LI` 分别是当前语言和可用语言列表。
- `langDetect(lang_li, source, candidate?)` 依次匹配指定语言、本地存储、浏览器偏好，最后回退到源语言或列表首项。
- `onLang(fn)` 在已有语言时立即调用一次。卸载时调用返回的 `un()`。
- `setLang(code)` 更新当前语言并通知订阅者。重复设置同一语言不会刷新。

## 组件文案

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` 需要 WebC 编译器处理。回调参数对应组件源语言 `_.nt` 的键。卸载时调用 `un()`。运行时忽略切换语言前或卸载后才返回的旧请求。当前请求失败时，保留已显示的文案，将错误输出到控制台，并清除失败的缓存。下次加载该语言时可重新请求。直接安装或从 CDN 导入的组件已经完成编译。

## 加载方式

- 整站使用 `setPacks(prefix, hash_li)`，`hash_li` 顺序与语言列表一致。`setProdLoad(load)` 注册自定义加载器，`load(code)` 返回 Promise，解析为按组件编号排列的二维数组，每个组件的词条按编译顺序排列。重新注册会清空整站语言包缓存。
- `langWait(code)` 预载整站语言包。它按语言匹配结果读取缓存，加载失败时抛出错误。开发模式从 `$i18n/dev.js` 导入 `devWait(comp_key, code)` 预载单个组件的词典。
- `i18nReg(comp_id, apply)` 订阅整站词典，`i18nComp(meta_url, source, lang_li, base_rel, apply)` 订阅独立组件词典，`i18nDemo(source, lang_li, prefix, hash_li, apply)` 订阅在线演示词典。三者都返回清理函数，`apply` 接收组件对应的词条数组或对象。
- `@webc.site/ui/$i18n/dev.js` 还导出 `i18nDev(key, apply)`、`i18nDevDrop(key)`、`devWait(key, code)` 和 `devWatch(path, refresh = i18nDevDrop)`。`devWatch` 返回停止函数，在页面隐藏时自动关闭事件流。组件源码统一使用 `$i18n`，开发编译器自动选择开发入口，下载版和 CDN 版不包含热更新逻辑。
