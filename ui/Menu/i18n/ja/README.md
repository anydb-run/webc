# 天井マウント型すりガラスサイドバーナビゲーションメニュー

シームレスな液体ガラス風天井・側面ナビゲーションパネル（外部シャドウなし）。`var(--nav-top, 68px)` を介して上部ナビゲーションバーの折りたたみ・表示に連動し、スムーズに位置を切り替えながら表示領域の高さを制限します。タイトル用の区切り線、多段階インデント（`.L3`）、アクティブ時の左側ブルーインジケーターを内蔵。CSRによる動的レンダリングとSSGによるプログレッシブ・ハイdrationに対応しています。

## 接続の要点

`[label, href, active, level]` リストを渡すだけで、リンクのネイティブな動作を維持できます。サイト内ナビゲーションが必要な場合は `onPick(href, index, label)` を渡し、選択された項目が先に更新されます。既存の静的メニューは `menuHydrate` を直接使ってバインドできます。アンマウント時には対応するクリーンアップ関数を呼び出してください。

## 使用例

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('ドキュメント', [
  ['クイックスタート', '#start', true],
  ['ディレクトリ構造', '#tree', false, 3]
])

// 段階的水合による静的レンダリング DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## パラメータとエクスポート

- `Menu(dom, onPick = null, cls = '')` はサイドバーをマウントし、`{ root, init, setActive, unmount }` を返します。`cls` はルートノードのクラス名に追加されます。
- `init(title, item_li)` はタイトルとリンクリストを同期して更新します。各項目は `[label, href, active?, level?]` 形式で、`level` が 2 を超える場合は `.L3` などのインデントクラスが使用され、省略された場合はトップレベル項目として処理されます。タイトルが空文字列の場合はタイトルバーが非表示になります。
- `setActive(indexOrHref)` は、0 から始まるインデックスまたはリンクアドレスに基づいて現在の項目を更新し、表示可能な位置までスクロールします。
- `onPick(href, index, label)` を渡すと、リンクがクリックされる前に現在の項目が更新され、ネイティブな遷移が阻止されてコールバックが実行されます。コールバックが返した後、ナビゲーションはアプリケーション側で決定されます。
- 名前付きエクスポート `menuHydrate(root, onPick = null)`：事前にレンダリングされた `.Menu` ノードを直接引き継ぎ、`[setActive, unmount]` を返します。ノードに `.MenuList` が存在しない場合は何もしない関数を返します。
