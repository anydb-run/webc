# 關於 WebC

WebC 由 `@webc.site/*` 核心原語包與 `ui/` 可分發跨端模組組成，堅持「可SEO內容靜態直出，交互能力按孤島水合」的架構邊界。

## 公式依需求渲染驗證

本頁包含數學公式，建置與開發伺服器會自動識別並依需求注入 Latin Modern Math 字體 (`math.woff2`) 與原生 MathML 標籤；不含公式的頁面不會產生任何公式腳本或字體載入開銷。

行內能量方程 $E = mc^2$ 與昇力公式 $L = \frac{1}{2}\rho v^2 S C_L$，以及高斯積分：

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## 架構分層

| 层级 | 目錄 | 職責 |
| :--- | :--- | :--- |
| 雙端原語 | `pkg/` | Web DOM、Lynx Element PAPI、編譯期 i18n、Rsbuild、SSG 引擎 |
| 可分發模組 | `ui/` | 樣式原語、純 JS 工具、跨端組件、零正則 Markdown 與 MathML |
| 站群組裝 | `site/` | `site.nt` 路由規則、Pug 骨架範本、輕量動態孤島 |
