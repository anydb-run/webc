# 液態玻璃基礎材質與設計記號牌

提供全站統一的 `:root` CSS 設計變量令牌與 `.Lg` 半透明液態玻璃表面類別，支援宿主覆寫變量自訂主題。

## 使用範例

```js
const panel = $div('Lg')
```

## 內建變數與樣式

- 色彩令牌：`--c-ink`、`--c-title`、`--c-txt`、`--c-sub`、`--c-muted`、`--c-main`、`--c-ok`、`--c-err`、`--c-line`、`--c-line-h`
- 表面漸變：`--bg-glass`、`--bg-card`、`--bg-card-h`、`--bg-pop`、`--bg-code`、`--bg-main`、`--bg-err`
- 陰影與字體：`--sh-in`、`--sh-card`、`--sh-pop`、`--font-mono`
- 樣式類 `.Lg`：半透明毛玻璃背景、細邊框與頂部內高光
