使用 `bun i` 或 `bun i -D` 安装依赖

开发之前，阅读代码与组件开发规范：

- [./skill/js.md](./skill/js.md)
- [./skill/webc.md](./skill/webc.md)
- [./i18n/zh/dev.md](./i18n/zh/dev.md)
- [./i18n/zh/styl.md](./i18n/zh/styl.md)
- [./i18n/zh/demo.md](./i18n/zh/demo.md)
- [./i18n/zh/i18n.md](./i18n/zh/i18n.md)

开发原则：

- 理解或定位代码，优先用 `codegraph explore "<符号名或问题>"`，而不是用 grep / find 或直接阅读文件（外面的仓库也是）
- 遵循分层复用架构：`pkg/` 放底层原语与构建工具，[./ui/](./ui/) 放可分发模块（小驼峰纯 JS 工具如 `scrollHide`/`outTap`/`key`/`store`/`rx`/`route` 无 `_.styl`、大驼峰基础样式 `Lg`/`Bg`/`Btn` 与交互排版组件），[./site/](./site/) 只做拼装
- 同一段视觉样式或纯 JS 逻辑在 2 处及以上出现时，优先下沉至 [./ui/](./ui/) 基础样式或纯 JS 工具模块复用，不重复手写
- 开发完成后运行 `bun test` 验证逻辑与构建
- 使用 `bun dev <Comp>` 或 `bun dev` 调试，浏览器统一访问 `http://127.0.0.1:3000` 验收桌面端与移动端（不用 `localhost`）
- 涉及中文文档或词条修改时，先完成中文编写并汇报审查，确认后再运行 `bun run tran` 生成其他语种

开发之后：

- 代码注释用英文
- 回复用中文
- markdown 禁用加粗，少用表格，多用无序列表
