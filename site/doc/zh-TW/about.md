# 關於 WebC

WebC 由 `@webc.site/*` 核心原語套件與 `ui/` 可分發模組組成，堅持「可 SEO 內容靜態直出，互動能力按孤島水合」的架構邊界。

## 公式按需渲染驗證

本頁包含數學公式，建置與開發伺服器會自動識別並按需注入 Latin Modern Math 字型 (`math.woff2`) 與原生 MathML 標籤；不含公式的頁面不會產生任何公式腳本或字型載入開銷。

行內能量方程 $E = mc^2$ 與升力公式 $L = \frac{1}{2}\rho v^2 S C_L$，以及高斯積分：

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## 架構分層

| 層級 | 目錄 | 職責 |
| :--- | :--- | :--- |
| 底層原語 | `pkg/` | Web DOM 原語、編譯期 i18n、Rsbuild、SSG 引擎 |
| 可分發模組 | `ui/` | 樣式原語、純 JS 工具、互動組件、零正則 Markdown 與 MathML |
| 站群拼裝 | `site/` | `site.nt` 路由規則、Pug 骨架範本、輕量動態孤島 |
