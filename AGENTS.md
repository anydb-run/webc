使用 `bun i` 或 `bun i -D` 安装依赖（`prepare` 会自动运行 `./init.js` 创建 `skill/` 软连接）

注意：`skill/` 是指向共享仓库 `webc.skill`（`../skill/<lang>`）的目录软连接，禁止在其中写入 WebC 私有内容，只放跨项目公共规范。

开发之前，阅读代码与组件开发规范：

- [JS 代码规范与审查指南](./skill/js.md)
- [WebC 组件开发与审查规范](./skill/webc.md)
- [3D 资产开发与优化规范](./skill/3d.md)
- [组件文档与演示规范](./skill/uiDoc.md)
- [文档规范](./skill/doc.md)
- [代码审查规范](./skill/review.md)
- [组件开发流程](./i18n/zh/guide/dev.md)
- [样式与无缝设计规范](./i18n/zh/guide/styl.md)
- [演示编写与调试指南](./i18n/zh/guide/demo.md)
- [编译期多语言与文档规范](./i18n/zh/guide/i18n.md)

开发原则：

- 理解或定位代码，优先用 `codegraph explore "<符号名或问题>"`，而不是用 grep / find 或直接阅读文件（外面的仓库也是）
- 遵循分层复用架构：`pkg/` 放底层原语与构建工具（含可选 3D 工具包 `pkg/3d`），[组件目录](./ui/) 放可分发模块（小驼峰纯 JS 工具如 `wgpu`/`scrollHide`/`outTap`/`key`/`store`/`rx`/`route` 无 `_.styl`、大驼峰基础样式 `Lg`/`Bg`/`Btn`、交互排版组件与 `Logo3d` 等 3D 资产），[站点目录](./site/) 只做拼装
- 同一段视觉样式或纯 JS 逻辑在 2 处及以上出现时，优先下沉至 [组件目录](./ui/) 基础样式或纯 JS 工具模块复用，不重复手写
- 开发完成后运行 `bun test` 与 `bun run check` 验证逻辑与依赖边界
- 使用 `bun dev <Comp>` 或 `bun dev` 调试，浏览器统一访问 `http://127.0.0.1:3000` 验收桌面端与移动端（不用 `localhost`）
- 涉及中文文档或词条修改时，先完成中文编写并汇报审查，确认后再运行 `bun run tran` 生成其他语种

开发之后：

- 代码注释用英文
- 回复用中文
- markdown 禁用加粗，少用表格，多用无序列表
