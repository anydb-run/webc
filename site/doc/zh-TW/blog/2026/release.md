---
title: WebC SSG 與零正則 Markdown 引擎發布
date: 2026-12-06T12:00:00Z
---

# WebC SSG 與零正則 Markdown 引擎發布

今天我們正式引入 `@webc.site/site` 靜態站群引擎與自研零正則狀態機 Markdown / MathML 渲染管線。

## 本次架構升級

- 聲明式 `site.nt` 配置驅動多語言靜態 HTML 建置、語言跳轉存根頁（`< 1.5KB`）與 Sitemap / RSS 輸出
- 純字符狀態機解析 CommonMark、GFM 表格、任務列表、GitHub Alert 與 `$...$` / `$$...$$` 公式偵測
- 自動生成 RealFavicon 全套圖示（`.favicon.hash` 快取跳過重複光柵化）與基於 `history.csv` 的多語言分頻道 RSS 訂閱
- 響應式頂部導覽元件 `ui/Side` 與 `ui/NavMenu`，兼顧 SEO 直出連結與行動端手勢抽屜互動
