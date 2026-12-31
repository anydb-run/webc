# 人工智能协作与 Skill 规范

共享规范仓库 `webc.skill` 收录面向编程代理的精炼规则，统一存放在与站点仓库同级的 `../skill/<语言>/` 目录中，保持各项目共享同一份规范且不混入单站点私有约定。

## 自动接入方式

- 共享仓库 `webc` 与 `webc.skill` 均默认通过 HTTPS 地址浅克隆到项目父目录（`../webc` 与 `../skill`），由 `zx` 驱动执行并回显命令
- 初始化新站点：在工作区目录执行 `webc init my-site` 时，会并发浅克隆（不存在时）或快进更新（已存在且干净时）`webc/` 与 `skill/`，随后创建站点并自动建立 `ext/webc/` 与 `skill/` 软链（语言目录按 `lang -> en -> zh` 回退）
- 在 WebC 源码仓：执行 `bun i` 时自动运行 `init.js`，若 `../skill` 不存在则先浅克隆，再按 `i18n.nt` 的 `from:` 语言把整个 `skill/` 目录软链至 `../skill/<lang>`
- 在下游站点：执行 `bun i` 时触发 `webc hook install`，并发克隆或快进更新 `../webc` 与 `../skill`，安装 `.githooks/pre-commit`，并补齐 `ext/webc/` 与 `skill/*.md` 软链（不覆盖已有本地文件）
- 离线或使用自定义镜像时可执行 `webc hook install --no-pull`、`--repo <url>` 或 `--webc-repo <url>`

## 核心规范文件

- [JS 代码规范](../../../skill/js.md)：纯函数无 `class`、箭头函数、合并 `const` 声明、列表变量命名与英文注释规则
- [组件开发规范](../../../skill/webc.md)：分层挂载、指针输入、按需加载、请求回调注入与 Safari 兼容性排查
- [下游站点手册](../../../skill/site.md)：站点目录职责、常用命令、`webc add` 软链同步与 `webc eject` 覆写流程
- [模块拆分与复用](../../../skill/reuse.md)：公共逻辑下沉时机与跨模块复用边界
- [三维资产规范](../../../skill/3d.md)：WebGPU、WGSL 着色器压缩与 3D 组件性能约束
- [文档规范](../../../skill/doc.md)：通用技术文档结构、语言风格与排版约定
- [组件文档规范](../../../skill/uiDoc.md)：组件 README 编写、`publish: false` 草稿状态与演示分工
- [代码审查规范](../../../skill/review.md)：提交前缺陷排查、冗余清理与安全性核对
- [译文润色规范](../../../skill/i18n.refine.md)：多语言译文校对与术语一致性要求

## 推荐协作流程

1. 在项目根目录 `AGENTS.md` 中引用 `skill/site.md`、`skill/js.md` 与 `skill/webc.md` 等关键规范
2. 在下游站点根目录运行 [`../webc/misc/compList.js`](../../../misc/compList.js) 查看组件与用途。优先通过 `webc add` 复用已有组件，确需私有组件时再用 `webc new` 创建
3. 编写完成后依次运行 `bun run check` 与 `bun test`，并在 `bun dev`（`http://127.0.0.1:3000`）完成桌面与移动端浏览器验收
4. 若站点同时新增了中文文档或词条，确认定稿后再执行翻译命令同步其他语言
