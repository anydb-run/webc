# 樣式與無縫設計規範

基於 [Lg](../../../ui/Lg/) 設計令牌、[Bg](../../../ui/Bg/) 無縫畫布與 [Btn](../../../ui/Btn/) 按鈕體系，保持樣式簡潔複用、不重複手寫漸層與尺寸。

## 1. 複用基礎樣式元件與變數令牌

- 可複用的色彩、漸層與佈局參數，優先在 `:root` 中透過 `Lg` 簡潔地定義核心變數（並保留兜底預設值，以支援單一元件的獨立預覽）；僅供單一元件使用的局部視覺值，則直接寫在元件的 `_.styl` 中：
  - 色彩層級：`var(--c-ink, #111)`、`var(--c-txt, #333)`、`var(--c-sub, #666)`、`var(--c-meta, #86868b)`、`var(--c-line, #00000014)`
  - 強調與回饋：`var(--c-main, #0071e3)`、`var(--c-ok, #0a7c50)`、`var(--c-err, #dc2626)`
  - 表面與標題：`var(--bg-glass)`、`var(--bg-main)`、`var(--bg-head)`、`var(--sh-head)`
  - 佈局節奏：`var(--w-max)`、`var(--pad-x)`、`var(--inset-x)`、`var(--sp-sec)`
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
- 下拉選單使用 [Select](../../../ui/Select/) 的自訂毛玻璃浮層 `.SelMenu`，避免直接跳出瀏覽器原生黑框 `<select>` 選單而破壞質感。
- 行動裝置與對齊細節：
  - 搜尋彈窗內清單容器 `.CardLi` 與頂部輸入框 `.SearchHead` 保持左右邊線零偏差對齊
  - 行動裝置搜尋彈窗靠上對齊以避開軟鍵盤，輸入框字號不小於 `16px` 防止 iOS 自動放大
  - 窄畫面網格自動收攏為單欄，保證頁面 `scrollWidth <= innerWidth`

## 4. Stylus、字型與資源撰寫要求

- 禁止在一般元件與 `demo/` 的 `.styl` 中設定 `font-family`；全站可變線上字型統一透過 [site.nt](../../../site/site.nt) 的 `css:` 欄位注入（預設載入 `18s` 字型包的 `t` 無襯線體與 `c` 等寬體），[Bg](../../../ui/Bg/) 透過 `@layer base` 統一設定全域字型、表單控制項的字型繼承與 `.Mono` 等寬工具類別（等寬顯示或輸入一律加上 `Mono` 類別，或使用 `<code>`/`<pre>`）。
- 撰寫標準 CSS 屬性，不手寫 `-webkit-` 前綴；樣式長度單位一律使用 `px`（禁用 `rem`、`em`、`pt`、`cm` 等單位，百分比 `%` 與視口約束 `dvh`/`vw` 除外），像素尺寸盡量取整數；`bun i` 會自動安裝 git `pre-commit` 掛鉤，提交時自動檢查改動的 `.styl`/`.css` 檔案並提示違規單位。
- Stylus 僅使用基礎縮排與變數，禁用自訂函數或複雜混入。
- 通用摺線箭頭、對勾和圓形清除圖示由 `Lg` 提供，分別使用 `var(--ico-chevron)`、`var(--ico-check)` 和 `var(--ico-clear)`。用 CSS 調整方向、大小和顏色。箭頭預設向右，返回按鈕和前進按鈕需適配從右往左排版。
- 靜態圖示放在 `ui/<Comp>/svg/`，演示專用圖示放在 `demo/svg/`。樣式透過 `url('./svg/name.svg')` 引用檔案，彩色圖示用 `background-image`，隨文字變色的圖示用 `mask-image` 和 `background-color currentColor`。JS 只切換類名或動態幾何參數。

## 5. SVG 壓縮與分發

- 在本倉庫執行 `bun i` 會自動安裝 `pre-commit` 掛鉤。提交時，SVGO 只壓縮暫存的 SVG，保留元素 ID 和獨立路徑。若同一檔案還有未暫存的修改，掛鉤只更新暫存區。開發、建置和瀏覽器執行時均不執行 SVGO。
- 直接引用 SVG 檔案，無須手寫 Base64 或轉義。建置工具將內嵌圖形編碼成文字 Data URL，轉義顏色中的 `#`、尺寸中的 `%` 等字符，保留檔名後的 `#id`。
- `webc dl` 保留 SVG 檔案和相對路徑。`webc pub` 將單一元件獨用的圖形內嵌到元件樣式中。多個元件引用相同圖形時，產生共用的 `svg/<hash>.js`，由相關元件導入。
- 線上站台預設內嵌不超過 4 KiB 的 SVG，較大的圖形單獨輸出。重複的內嵌圖形透過 CSS 變數重用。離線 App 將圖形打包到 `app.js`。
