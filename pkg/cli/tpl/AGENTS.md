# 站点开发规范

使用 `bun i` 安装依赖。通用组件与规范由同级共享仓库 `../webc` 与 `../skill` 提供（`bun i` 触发 `webc hook install` 并发克隆或更新这两个仓库，并按 `i18n.nt` 的源语言补齐 `ext/webc/` 与 `skill/` 软连接）。

- 禁止在共享软连接文件中写入本站私有约定
- 本站专属约定请写在独立实体文档（如 `skill/site.local.md`）
