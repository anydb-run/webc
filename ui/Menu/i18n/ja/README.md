# 天井マウント型すりガラスサイドバーナビゲーションメニュー

シームレスな液体ガラス風天井・側面ナビゲーションパネル（外部シャドウなし）。`var(--nav-top, 68px)` を介して上部ナビゲーションバーの折りたたみ・表示に連動し、スムーズに位置を切り替えながら表示領域の高さを制限します。タイトル用の区切り線、多段階インデント（`.L3`）、アクティブ時の左側ブルーインジケーターを内蔵。CSRによる動的レンダリングとSSGによるプログレッシブ・ハイdrationに対応しています。

## 使用例

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'ドキュメント',
  [
    ['クイックスタート', '#start', true],
    ['ディレクトリ構造', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// 段階的水合による静的レンダリング DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## パラメータとエクスポート

- デフォルトエクスポート `Menu(dom, title, item_li, onPick)`：項目は `[label, href, active, level]` の形式。返却値は `{ setItems, setActive, setTitle, unmount }`
- 名前付きエクスポート `menuHydrate(root, onPick)`：プリレンダリング済みの `.Menu` ノードを直接引き継ぎ、返却値は `[setActive, unmount]`
