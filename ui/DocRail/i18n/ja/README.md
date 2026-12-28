# 上部ナビゲーションに合わせて位置と高さを調整する吸着サイドバー

サイドバーに `.DocRail` を追加し、本文と並べて配置します。ページをスクロールすると、サイドバーはナビゲーションの下で固定され、コンテンツが長すぎる場合は独立してスクロールできます。

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- `--nav-top` で吸着位置を制御し、デフォルトでは 82px を確保します。
- `--rail-gap` で下部の余白を制御し、デフォルトでは 20px を確保します。最大高さは `100dvh` からこれら2つの距離を差し引いた値です。
- [Menu](https://webc.site/zh/ui/Menu) と [Timeline](https://webc.site/zh/ui/Timeline) にはサイドバーのスタイルが含まれています。複数カラムレイアウトは [DocGrid](https://webc.site/zh/ui/DocGrid) と組み合わせて使用できます。
