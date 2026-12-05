# webc

跨 Web 与 Lynx 的无框架函数式组件体系与构建工具链。

每个组件以独立目录存放源码、样式、多语言词条与预览入口，可单独复制到消费项目并自动安装依赖。

基于 [oxc-parser](https://www.npmjs.com/package/oxc-parser) 在编译期重写 `$i18n` 调用为按位置下标读取的语言包访问，语言切换时原地刷新界面文字而无需重载页面。

开发期按组件按需加载未压缩词条并支持热更新；发布期按语言合并为内容哈希文件，可选上传至对象存储或写入本地目录。

## 安装

全局安装命令行工具（需先安装 [Bun](https://bun.sh/)）：

```sh
bun i -g @webc.site/cli
```

## 使用

创建组件、启动展示站预览并按组件名安装到消费项目：

```sh
# 创建新组件脚手架
webc new Alert

# 启动全组件展示站预览
webc dev

# 启动单组件隔离调试（可选开启 Lynx 调试流）
webc dev Copy --lynx

# 复制组件源码到当前项目并安装缺失依赖
webc add Copy Toast

# 构建生产资源与内容哈希语言包
webc build --target all
```

## 包结构

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli)：命令行工具，集成脚手架、调试、翻译、安装与打包流程
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile)：`$i18n` 抽象语法树编译器、导入依赖扫描器与 `.nt` 语言包编译校验器
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n)：多语言状态管理、跨标签页广播与双端运行时加载器
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild)：统一 Web 与 [Lynx](https://lynxjs.org/) 构建配置的 [Rsbuild](https://rsbuild.dev/) 插件与展示站中间件
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web)：浏览器原生节点操作、事件绑定、剪贴板与虚拟滚动条原语
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx)：基于 Lynx Element PAPI 的双端对齐节点原语与主后台双线程桥接
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx)：极简纯函数响应式值容器与派生订阅原语

## 组件目录

每个组件位于 `ui/<组件名>/` 下，自包含全部运行时与文档资源：

- `_.js`：组件主入口，导出挂载函数 `(dom, ...args) => unmount`
- `_.styl`：[Stylus](https://stylus-lang.com/) 样式，写在组件根类名作用域下，不跨组件 `@import`
- `i18n/<语言>/_.nt`：单层平铺键值词条，支持 [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) 模板插值
- `i18n/<语言>/README.md`：组件说明文档，首行标题用于展示站索引摘要
- `demo/`：独立预览入口，执行 `webc add` 时自动跳过

## 内置组件

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box)：带标签与多行描述的容器卡片
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy)：一键复制按钮，含状态提示与自动复位
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n)：下拉语言选择器
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll)：跨平台自定义悬浮滚动条容器
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab)：状态切换选项卡面板
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast)：顶部轻提示，支持自动关闭、队列替换与按下 Esc 退出

## 翻译配置

执行 `webc tran` 或在构建命令中传入 `--tran` 时，通过 [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) 翻译 `.nt` 词条与文档。

仓库根目录 `i18n.nt` 示例：

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`：待扫描翻译目录通配符
- `from`：源语言代码
- `to`：目标语言代码列表，省略时翻译至工具内置全部目标语言

各子包接口说明与命令行完整参数列表详见 [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli) 文档。
