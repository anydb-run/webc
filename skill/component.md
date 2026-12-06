# 组件开发指南（`ui/<Comp>/`）

面向 Web 与 Lynx 双端运行时的纯函数式独立组件编写约定。完整流程与设计规范见：

- [组件开发流程](../i18n/zh/dev.md)
- [样式与无缝设计规范](../i18n/zh/styl.md)
- [演示与调试指南](../i18n/zh/demo.md)
- [多语言与文档规范](../i18n/zh/i18n.md)

## 1. 目录结构规范

每个组件在 `ui/<Comp>/` 下自包含源码、样式、多语言词条、文档与独立预览入口：

- `ui/<Comp>/_.js`：组件主入口，导出挂载函数 `(dom, ...args) => unmount`（或返回 `[api..., unmount]`）
- `ui/<Comp>/_.styl`：Stylus 样式，严格写在组件根 class 命名空间下（如 `.Box`、`.Copy`、`.Toast`），禁止使用跨组件 `@import`
- `ui/<Comp>/i18n/<lang>/_.nt`：单层平铺键值词条文件，支持 `bfmt` 变量插值 `$[var]`，禁止嵌套对象或同目录多 `.nt` 文件
- `ui/<Comp>/i18n/<lang>/README.md`：组件文档，首行 `# <一句话简介>` 自动提取至展示站首页卡片
- `ui/<Comp>/demo/`：独立开发预览入口（`_.js` / `_.styl`），零后端依赖；消费端执行 `webc add` 时自动忽略此目录

## 2. 双端原语与响应式

- 节点原语统一从 `@webc.site/web` 导入（构建期 Lynx 环境自动映射至 `@webc.site/lynx`）：
  - 容器与标签：`$div`、`$b`、`$span`、`$a`、`$img`、`$scroll`、`$new`
  - 属性与操作：`$txt`、`$cls`、`$attr`、`$style`、`$add`、`$ins`、`$rm`、`$on`、`$root`、`$esc`
- 状态默认使用命令式节点更新；需要派生或响应绑定时使用 `@webc.site/rx`（`val`、`calc`、`bind`），组件挂载函数返回 `unmount` 时必须清理全部事件与定时器

## 3. 编译期多语言 `$i18n`

- 从 `@webc.site/i18n` 导入 `$i18n`，回调参数名即 `.nt` 词条键名，顺序按回退语言定义：

```js
import { $i18n } from '@webc.site/i18n'
import { $txt } from '@webc.site/web'

const un = $i18n((copy, copied_n) => {
  $txt(btn, copy)
  $txt(tip, copied_n(count))
})
```

- 返回值 `un` 务必在组件 `unmount()` 中调用，确保卸载后无语言订阅泄漏

## 4. 常用开发命令

- 创建组件脚手架：`bun new <Comp>`
- 展示站全库预览：`bun dev`
- 单组件隔离预览：`bun dev <Comp>`
- 递归安装组件到外部项目：`bun pkg/cli/src/_.js add <Comp>`
- 扫描编译生产语言包：`bun run i18n`
