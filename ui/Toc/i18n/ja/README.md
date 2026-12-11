# 記事目次アウトラインナビゲーション

`Menu`と`scrollSpy`を組み合わせた右側フローティングアウトラインコンポーネント。記事コンテナから`id`付きの見出しを自動スキャン、スクロール連動ハイライト、SSG静的目次の直接ハイドレーションに対応。

## 使用例

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// CSRによる自動スキャンレンダリング
const [setSource, setTitle, unmount] = Toc(aside, '目次', article_el)

// SSG静的ハイドレーション
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## パラメータとエクスポート

- デフォルトエクスポート`Toc(dom, title, src, scroll_view = window, offset = 110)`：`src`はコンテナ要素または`[[label, id, level], ...]`に対応、`[setSource, setTitle, unmount]`を返す
- 名前付きエクスポート`tocHydrate(root, scroll_view = window, offset = 110)`：静的レンダリングされた`.Menu.Toc`ノードを引き継ぎ、スクロールハイライトをバインド、アンマウント関数を返す
