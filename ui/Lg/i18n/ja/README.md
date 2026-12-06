# 液体ガラスのベース素材とデザイントークン

サイト全体で統一された `:root` CSS デザイン変数トークンと `.Lg` 半透明液体ガラス表面クラスを提供します。ホスト側で変数を上書きしてテーマをカスタマイズできます。

## 使用例

```js
const panel = $div('Lg')
```

## 組み込み変数とスタイル

- カラートークン：`--c-ink`、`--c-title`、`--c-txt`、`--c-sub`、`--c-muted`、`--c-main`、`--c-ok`、`--c-err`、`--c-line`、`--c-line-h`
- 表面グラデーション：`--bg-glass`、`--bg-card`、`--bg-card-h`、`--bg-pop`、`--bg-code`、`--bg-main`、`--bg-err`
- シャドウとフォント：`--sh-in`、`--sh-card`、`--sh-pop`、`--font-mono`
- スタイルクラス `.Lg`：半透明のすりガラス風背景、細いボーダー、上部の内側ハイライト
