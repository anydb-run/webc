# 記事目次アウトラインナビゲーション

`Menu`と`scrollSpy`を組み合わせた右側フローティングアウトラインコンポーネント。記事コンテナから`id`付きの見出しを自動スキャン、スクロール連動ハイライト、SSG静的目次の直接ハイドレーションに対応。

## 接続の要点

まず本文をマウントし、次に `spyScan(article)` の結果をディレクトリに渡します。記事を切り替えた後は `init(title, src)` を呼び出すと、コンポーネントが古いスクロール監視を置き換えます。カスタムのスクロールコンテナを使う場合は、同じコンテナをディレクトリに渡してください。アンマウント時は `unmount()` を呼び出します。

## 使用例

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSRによる自動スキャンレンダリング
const [init, unmount] = Toc(aside)
init('ディレクトリ', spyScan(article_el))

// SSG静的ハイドレーション
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## パラメータとエクスポート

- `Toc(dom, scroll_view = window, offset = 110)` は `[init, unmount]` を返します。
- `init(title, src)` はタイトルとディレクトリを同期的に更新します。`src` は `[[id, label, level, el?], ...]` の配列で、`spyScan` の出力と一致します。
- 名前付きエクスポート`tocHydrate(root, scroll_view = window, offset = 110)`：静的レンダリングされた`.Menu.Toc`ノードを引き継ぎ、スクロールハイライトをバインド、アンマウント関数を返す
