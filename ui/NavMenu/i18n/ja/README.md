# NavMenu レスポンシブ対応トップナビゲーションメニュー

デスクトップでは、互いに独立したガラス調カプセル型のナビゲーションリンクを横に並べて表示する（`Btn` の `.BtnP` を再利用し、右側の `.BtnC` と同じ高さ・同じ質感とする。現在の項目 `.A` は内側陰影で識別）。ビューポート幅が `<= 700px` 以下では自動的に円形のハンバーガーボタンに折りたたまれ、クリックで `ui/Side` のサイドドローヤーナビゲーションがポップアップする。同時に、プログレッシブ・ハイドレーションによる静的レンダリングの HTML `<a>` リンクリストにも対応する。

## 使い方

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// クライアントサイドレンダリング
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['トップ', '/zh/', true],
    ['ドキュメント', '/zh/doc/dev', false],
    ['コンポーネント', '/zh/ui/', false]
  ],
  document.body
)

// SSG 静的 HTML 段階的水合（SEO 直出しの <a> タグを維持）
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## 機能

- デスクトップの `.NavList > .NavLink.BtnP` とモバイルのドローヤー内 `.NavDrawer > .NavLink` は、同じ状態を共有する
- デスクトップのリンクスタイルはすべて `.BtnP` に由来し、追加の外枠はなく、左端はページコンテンツ `.PageW` と揃い、負の margin による補正は不要
- SSGによるプリレンダリングの直接出力とWebクライアントサイドレンダリングに対応
