---
title: WebC SSG 与零正则 Markdown 引擎发布
date: 2026-12-06T12:00:00Z
---

# WebC SSG 与零正则 Markdown 引擎发布

今天我们正式引入 `@webc.site/site` 静态站群引擎与自研零正则状态机 Markdown / MathML 渲染管线。

## 本次架构升级

- 声明式 `site.nt` 配置驱动多语言静态 HTML 构建、语言跳转存根页（`< 1.5KB`）与 Sitemap / RSS 输出
- 纯字符状态机解析 CommonMark、GFM 表格、任务列表、GitHub Alert 与 `$...$` / `$$...$$` 公式检测
- 自动生成 RealFavicon 全套图标（`.favicon.hash` 缓存跳过重复光栅化）与基于 `history.csv` 的多语言分频道 RSS 订阅
- 响应式顶部导航组件 `ui/Side` 与 `ui/NavMenu`，兼顾 SEO 直出链接与移动端手势抽屉交互
