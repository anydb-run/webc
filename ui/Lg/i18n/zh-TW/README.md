# 液態玻璃基礎材質與設計記號牌

提供全站統一的 `:root` CSS 視覺與佈局變數令牌，以及 `.Lg` 半透明液態玻璃表面類，支援宿主覆寫變數一鍵自訂主題與頁面寬度。

## 接入要點

在使用玻璃材質的元件入口匯入 `./ui/Lg/_.js`。直接給容器加上 `Lg` 類別，或在元件樣式中引用下列變數。主題覆蓋應放在對應容器上，無需註冊 JavaScript 回調。

## 使用範例

```js
const panel = $div('Lg')
```

## 通用圖示

使用 `mask-image` 引用 `--ico-chevron`（折線箭頭）、`--ico-check`（對勾）或 `--ico-clear`（圓形清除），以 `currentColor` 跟隨文字顏色。折線箭頭預設向右。設定 `scale var(--ico-forward-x) 1` 表示前進，設定 `scale var(--ico-back-x) 1` 表示返回。方向跟隨最近的 `dir="rtl"` 或 `dir="ltr"` 容器。

## 內建變數與樣式

- 色彩令牌：`--c-ink`、`--c-txt`、`--c-sub`、`--c-meta`、`--c-main`、`--c-ok`、`--c-err`、`--c-line`
- 表面漸變與標題質感：`--bg-glass`、`--bg-main`、`--bg-head`、`--sh-head`，以及統一定義的複用漸變 `--bg-ctl`（按鈕/選擇器玻璃面）、`--bg-err`（警示紅）、`--bg-hint`（主題色淡染）、`--bg-lift`/`--bg-lift-hot`（淺色抬升面與懸停）、`--bg-code`（程式碼底）；元件直接以 `var(--bg-*)` 引用，不再各自撰寫兜底漸變
- 佈局與節奏記號：`--w-max`（全域最大容器寬，預設 `1360px`）、`--pad-x`（桌面 `24px` / 行動端 `16px`）、`--sp-sec`（章節標題上留白 `16px` / 行動端 `14px`）、`--nav-top`（吸頂側欄頂部偏移 `68px`，`:root.NavHide` 收合狀態自動切換為 `16px`）
- `.Lg` 提供半透明毛玻璃背景、細邊框與頂部高光。
- `.LgPanel` 提供下拉浮層的邊框、陰影與視窗尺寸限制。`.LgOption` 使用 Flex 將選項名稱與輔助文字分列對齊。
- `.LgEllipsis` 將超出可用寬度的單行文字顯示為省略號。放在巢狀的 Flex 容器內時，給需要收縮的父項目設定 `min-width: 0`。
