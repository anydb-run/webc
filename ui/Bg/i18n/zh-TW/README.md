# 無縫絲綢柔光畫布背景

提供全站統一的淺灰白絲綢柔光背景與基礎排版重置，可透過 `.Bg` 復用於獨立畫布容器。

## 接入要點

在應用入口匯入一次 `import './ui/Bg/_.js'` 即可套用全頁背景和字體規則。局部容器使用 `Bg` 類別。沒有掛載回調或卸載句柄。

## 使用範例

```js
const canvas = $div('Bg')
```

## 樣式說明

- 在 `@layer base` 中統一設定 `html, :host` 全域無襯線可變字型 `t`、平滑捲動與字型微調，避免覆蓋元件局部優先權
- 自動設定 `html, body` 固定視口背景 `svg/bg.svg` 與主墨色 `var(--c-ink, #111)`
- 為 `code, kbd, samp, pre` 與 `.Mono` 工具類（含 `.Mono > input` / `.Mono > textarea`）統一配置等寬字型 `c`，並為表單控制項開啟 `font-family: inherit`
- 樣式類 `.Bg` 可直接用於局部區塊的背景填充
