# スクロールアンカーのハイライト追跡

軽量な純粋 JS のスクロールリスナー。ビューポートまたはスクロールコンテナ内で現在読まれている見出しのインデックスをリアルタイムで計算し、サイドバーの目次の自動ハイライトを駆動します。また、見出しを自動スキャンするツール `spyScan` を提供します。

## 接続の要点

読み進める順序で並べられた見出しノードと `onActive(index, el)` を渡します。バインド時に即座に現在の項目を同期し、その後は一致する項目が変更された場合にのみコールバックされます。本文を再構築した後は、まず古いリスナーを解除し、新しい見出しリストで再度バインドします。

## 使用例

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## パラメータとエクスポート

- デフォルトエクスポート `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`：`target_li` は固定で要素配列、`scroll_view` のスクロールイベントを監視し、ヒット要素のインデックスが変更された際に `onActive(idx, el)` をコールバック、`unmount()` というクリーンアップ関数を返す
- 名前付きエクスポート `spyScan(container, sel = 'h2[id], h3[id]')`：コンテナ内の `id` 付き見出し要素をスキャンし、`[[id, text, level, el], ...]` を返します。
