# 記事目次アウトラインナビゲーション

`Menu`と`scrollSpy`を組み合わせた右側フローティングアウトラインコンポーネント。記事コンテナから`id`付きの見出しを自動スキャン、スクロール連動ハイライト、SSG静的目次の直接ハイドレーションに対応。

## 使用例

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSRによる自動スキャンレンダリング
const [setSource, setTitle, unmount] = Toc(aside, '目次', spyScan(article_el))

// SSG静的ハイドレーション
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## パラメータとエクスポート

- デフォルトエクスポート `Toc(dom, title, src, scroll_view = window, offset = 110)`：`src` は `[[id, label, level, el?], ...]` 形式の配列に固定され、`spyScan` の出力と一致します。返り値は `[setSource, setTitle, unmount]` です。コンテナからスキャンする場合は、まず `spyScan(container)` を呼び出してください。
- 名前付きエクスポート`tocHydrate(root, scroll_view = window, offset = 110)`：静的レンダリングされた`.Menu.Toc`ノードを引き継ぎ、スクロールハイライトをバインド、アンマウント関数を返す
