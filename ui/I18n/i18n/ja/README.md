# 多言語切り替えボタンと仮想スクロール選択ポップアップ

`@i18n.site/lang` の言語リストを統合し、`Box` と `Scroll` を組み合わせてリフレッシュなしの言語切り替え体験を提供します。

## 使用例

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## インターフェース説明

- デフォルトで `I18n(dom, code_li, pop_dom, onPick)` をエクスポート：言語アイコンボタンをマウントし、`unmount()` を返します。
- 名前で `i18nOpen(pop_dom, code_li, onPick, onClose)` をエクスポート：言語選択ウィンドウを直接表示します。
