# NavMenu レスポンシブ対応トップナビゲーションメニュー

デスクトップではガラス調カプセル型のナビゲーションリンクを横方向に表示（現在のアクティブ項目には二重線アウトラインのハイライト `.A` が付与される）。ビューポート幅が `<= 700px` 以下の場合、自動的に円形ハンバーガーボタンに折りたたまれ、クリックすると `ui/Side` サイドドロワーナビゲーションがポップアップ表示される。同時に、プログレッシブハイドラレーションによる静的レンダリングの HTML `<a>` リンクリストにも対応する。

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

- デスクトップ版の `.NavList > .NavLink` とモバイル版ドロワーの `.NavDrawer > .NavLink` が同じ状態を共有
- アクティブ状態の `.A` はグラスモーフィズムと `3px double` のダブルボーダー質感を採用
- SSG プリレンダリング直出し、Web CSR、および Lynx PAPI クロスプラットフォームに対応
