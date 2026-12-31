# 组件开发流程

四层复用组件架构与开发闭环。

## 1. 分层与公共代码复用

- 平台原语层 [pkg/](../../../pkg/)：存放编译器、运行时原语与构建工具，不写视觉主题或业务逻辑
- 纯 JS 工具层（`ui/<name>/`，小驼峰命名，如 [dom](../../../ui/dom/)、[key](../../../ui/key/)、[lazyMount](../../../ui/lazyMount/)、[link](../../../ui/link/)、[outTap](../../../ui/outTap/)、[router](../../../ui/router/)、[rx](../../../ui/rx/)、[scrollHide](../../../ui/scrollHide/)、[scrollSpy](../../../ui/scrollSpy/)、[store](../../../ui/store/)）：存放跨组件复用的纯 JS 行为与工具逻辑；不含 `_.styl` 与 `demo/`，可作为一等模块参与 `webc add`、CDN 单文件导入，在展示站按用途归入「纯脚本」或「请求与路由」等分类
- 基础样式组件层（`style` 类，大驼峰命名）：如 [Lg](../../../ui/Lg/)（设计令牌与玻璃材质）、[Bg](../../../ui/Bg/)（无缝画布背景）、[Btn](../../../ui/Btn/)（统一按钮体系）、[Badge](../../../ui/Badge/)、[DocGrid](../../../ui/DocGrid/)、[Load](../../../ui/Load/)；`_.js` 无任何 JS 导出，仅做自身 `_.styl` 与基础样式组件的副作用导入
- 交互与内容组件层（`ui` 类，大驼峰命名）：复用基础样式组件与纯 JS 工具模块，导出纯函数挂载接口并返回卸载句柄或控制集合（多句柄元组时 `unmount` 放最后，4 项及以上返回具名对象）
- 展示站拼装层 [site/](../../../site/)：保留页面配置 [site.nt](../../../site/site.nt)、Pug 骨架与入口脚本，通用交互、原语与排版全部下沉到 `ui/` 或 `pkg/`
- 共享演示排版 [ui/_demo/](../../../ui/_demo/)：`_` 前缀目录用于组件 `demo/` 复用示例数据生成函数与公共布局样式（如 `.DemoRow`、`.DemoCol`、`.DemoMsg`），编译与分发流程自动忽略下划线前缀目录

## 2. 脚手架与目录规划

- 新建前在 WebC 根目录运行 [`./misc/compList.js`](../../../misc/compList.js)，查看组件名与用途。阅读 [ui/](../../../ui/) 下候选组件的文档与实现，优先复用、组合或扩展已有能力。
- 脚手架自动更新[组件分组](../../../site/compGroup.js)。小驼峰工具归入 `cat_js`，大驼峰组件归入 `cat_ui`，也可用 `--cat` 指定已有分组。在仓库根目录运行 `bun new motionCurve` 创建小驼峰纯脚本组件。脚手架只生成 `_.js` 和 `i18n/zh/README.md`。替换示例函数，分别验证独立导入和实际调用方。可参考 [ease](../../../ui/ease/) 和 [textSegment](../../../ui/textSegment/)。
- 带样式和演示的组件使用大驼峰命名，运行以下命令生成完整目录。

```sh
bun new Alert
```

- 目录结构约定：
  - `ui/<Comp>/_.js`：组件主入口
  - `ui/<Comp>/_.styl`：组件样式
  - `ui/<Comp>/demo/`：独立预览入口与 `demo/i18n/zh/_.nt` 演示词条（`dl`/`pub` 与 `add` 自动忽略）
  - `ui/<Comp>/i18n/zh/_.nt`：组件中文词条（仅放组件本体用到的文案）
  - `ui/<Comp>/i18n/zh/README.md`：组件中文说明文档
  - `ui/<Comp>/svg/`：组件自用 SVG 图标（按需创建）

## 3. 编写组件逻辑（`ui/<Comp>/_.js`）

- 开发前阅读 [JS 代码规范](../../../skill/js.md)（纯函数无 `class`、箭头函数、合并 `const` 声明、列表变量以 `_li` 结尾、英文注释）。
- 节点、查询与清理统一从 [dom](../../../ui/dom/)（`../dom/_.js`）导入原语：
  - 容器与标签：`$div`、`$b`、`$btn`、`$span`、`$a`、`$img`、`$scroll`、`$new`
  - 操作与查询：`$txt`、`$cls`、`$join`、`$toggle`、`$attr`、`$get`、`$has`、`$find`、`$style`、`$add`、`$ins`、`$rm`、`$clear`
  - 事件与卸载：`$on`、`$esc`、`$root`、`$un`（聚合多个卸载函数并保证幂等清理）、`$unPush`（仅收集函数类型的可选卸载句柄）
- 禁止直接调用 `document.createElement`；清理或替换动态列表子节点时使用 `$rm` 或 `$clear`，不要依赖 `.textContent = ''`，保证浏览器与无头测试环境行为一致。
- 组件禁止直接发业务请求。必需接口按位置传给 `init(load, submit)`，同一可选功能的回调按位置一次传给 `setXxx(a, b, c)`，整组注册和注销。演示提供本地数据，正式站点自行注入请求回调。完整示例见 [组件开发指南](../../../skill/webc.md)。
- 接受外部列表或标签的组件，需支持 `(lang) => ...` 加载器或提供 `init(title, item_li)` 等原地更新句柄，独立状态通过 `setActive` 更新，确保切换语言时无刷新同步变更并保留用户交互状态（详见 [多语言与文档规范](./i18n.md)）。
- 跨组件依赖直接用相对路径导入（例如 `import '../Btn/_.js'` 或 `import scrollHide from '../scrollHide/_.js'`），[dl.js](../../../pkg/cli/src/cmd/dl.js) 与 `webc add` 会自动解析传递依赖。

## 4. 编写样式与图标（`ui/<Comp>/_.styl`）

- 遵循 [样式与无缝设计规范](./styl.md)，优先复用 `Lg` 变量令牌与 `Btn`/`Badge` 类名，禁止跨组件 `@import`。

## 5. 编写独立演示与文档

- 演示规范见 [演示与调试指南](./demo.md)，词条与 README 规范见 [多语言与文档规范](./i18n.md)。

## 6. 测试与视觉验收

1. 在 [ui.component.test.js](../../../test/ui.component.test.js) 补充新组件单元测试；涉及 `ui/` 目录增删或跨组件依赖变更时同步更新 [site.test.js](../../../test/site.test.js)、[dist.test.js](../../../test/dist.test.js) 与 [cli.test.js](../../../test/cli.test.js)。
2. 运行 `bun test` 验证组件行为、两步构建（`dl` -> `pub`）、`add` 依赖安装与展示站构建。
3. 执行 `bun dev <Comp>` 与 `bun dev`，在浏览器打开 `http://127.0.0.1:3000` 检查桌面端（`1280x800`）与移动端（`390x844`）。

## 7. 复查与多语言翻译

- 对照 [JS 代码规范](../../../skill/js.md) 与 [样式与无缝设计规范](./styl.md) 复查重复代码与类名冲突。
- 确认中文文档与词条定稿后，运行 `bun run tran` 同步生成其余语言版本。
