# 樣式與無縫設計規範

基於 [Lg](../../ui/Lg/) 設計令牌、[Bg](../../ui/Bg/) 無縫畫布與 [Btn](../../ui/Btn/) 按鈕體系，保持樣式簡潔複用、不重複手寫漸層與尺寸。

## 1. 複用基礎樣式元件與變數令牌

- 色彩、漸層、圓角陰影優先使用 `Lg` 在 `:root` 定義的 CSS 變數（帶預設值以兼顧單元件獨立預覽）：
  - 文字與細線：`var(--c-ink, #111)`、`var(--c-title, #222)`、`var(--c-txt, #333)`、`var(--c-sub, #666)`、`var(--c-muted, #777)`、`var(--c-line, #00000014)`
  - 強調與回饋：`var(--c-main, #0071e3)`、`var(--c-ok, #0a7c50)`、`var(--c-err, #dc2626)`
  - 玻璃表面：`var(--bg-glass)`、`var(--bg-card)`、`var(--bg-pop)`、`var(--bg-code)`、`var(--sh-in)`、`var(--sh-card)`、`var(--sh-pop)`
- 按鈕樣式統一在 JS 中 `import '../Btn/_.js'` 並複用類名，禁止在業務元件或 `demo/_.styl` 中重寫按鈕尺寸與背景：
  - `.Btn` / `.Btn.Main` / `.Btn.Err`：常規、主色與警示按鈕
  - `.BtnC`：`44x44px` 圓形懸浮工具按鈕（`Back`、`I18nBtn`、`SearchBtn` 共用）
  - `.BtnIco`：`32x32px` 行內圖示按鈕（自動 `flex-shrink: 0` 防擠壓換行）
- 頁面或單元件除錯背景統一透過 JS `import '../Bg/_.js'` 複用無縫絲綢柔光畫布，不複製貼上漸層背景。

## 2. 作用域與類名防衝突

- 樣式全部寫在元件自身根類名之下（如 `.Card`、`.Tab`、`.Box`）。
- 元件內部子元素類名嚴禁與其他元件根類名同名，防止組合掛載時樣式串擾：
  - `Box` 彈窗內容殼使用 `.BoxCard`，不與 `Card` 元件的 `.Card` 重名
  - `Tab` 標籤列使用 `.TabNav`，不與 `Nav` 元件的 `.Nav` 重名（避免繼承 `pointer-events: none`）
  - `Scroll` 示範條目使用 `.Item`，不與 `.Card` 重名
- 禁止在 `_.styl` 或 `demo/_.styl` 中跨元件 `@import`；相依樣式統一透過 JS `import '../Other/_.js'` 自動帶入。

## 3. 無縫液態玻璃設計細節

- 去除大白盒巢狀：內容直接排版在 `Bg` 流體畫布上，避免厚重白底大面板與通欄白條頂欄。
- 下拉選單使用 [Select](../../ui/Select/) 的自訂毛玻璃浮層 `.Menu`，避免直接彈出瀏覽器原生黑框 `<select>` 選單破壞質感。
- 行動裝置與對齊細節：
  - 搜尋彈窗內清單容器 `.CardLi` 與頂部輸入框 `.SearchHead` 保持左右邊線零偏差對齊
  - 行動裝置搜尋彈窗靠上對齊以避開軟鍵盤，輸入框字號不小於 `16px` 防止 iOS 自動放大
  - 窄畫面網格自動收攏為單欄，保證頁面 `scrollWidth <= innerWidth`

## 4. Stylus 與資源編寫要求

- 撰寫標準 CSS 屬性，不手寫 `-webkit-` 前綴；像素尺寸盡量取整數 `px`。
- Stylus 僅使用基礎縮排與變數，禁用自訂函數或複雜混入。
- 元件圖示放在 `ui/<Comp>/svg/`，在 `_.styl` 中以 `./svg/xxx.svg` 相對路徑引用；`webc dl` 與 `webc pub` 會自動掃描、內嵌或提取去重。
- 面向 Lynx 的核心結構與啟用狀態不依賴 `:has()`、`::backdrop`、`::-webkit-scrollbar` 等 Web 專屬選擇器。
