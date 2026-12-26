# NavMenu レスポンシブ対応トップナビゲーションメニュー

デスクトップでは、互いに独立したガラス調カプセル型のナビゲーションリンクを横方向に並べて表示します（`Btn` の `.BtnP` を再利用し、右側の `.BtnC` と同じ高さと質感にします。現在の項目 `.A` は内凹シャドウで識別）。ビューポート幅が `<= 700px` の場合は自動的に丸いハンバーガーボタンに折りたたまれ、初回クリック時に `ui/Side` のサイドドロワーナビゲーションをオンデマンドでロードします。段階的ハイデーションによる静的レンダリングの HTML `<a>` リンクリストにも対応します。

## 導入のポイント

`NavMenu(dom, pop_dom?, onPick?)` を呼び出してマウントし、`[init, setActive, unmount]` を返します。`init(items, active?)` でリンクと現在のページを同時に設定します。各項目は `[label, href]` だけで構いません。現在のページにはリンクアドレスか 0 からのインデックスを渡せ、省略した場合は前回の選択を引き継ぎます。現在のページのみの切り替えは `setActive(key)` を使用します。

デスクトップナビゲーションとモバイルドロワーは、オプションの `onPick(href, index, label)` を共有します。戻り値は不要です。コールバックを渡すと、アプリケーション側で遷移を処理します。静的ナビゲーションでは `navMenuHydrate` を呼び出して既存のリンクにバインドし、アンマウント時に返されたクリーンアップ関数を呼びます。

## 使い方

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// クライアントサイドレンダリング
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['ホーム', '/zh/'],
  ['ドキュメント', '/zh/doc/dev'],
  ['コンポーネント', '/zh/ui/']
], '/zh/')

// SSG 静的 HTML 段階的水合（SEO 直出しの <a> タグを維持）
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## 機能

- デスクトップの `.NavList > .NavLink.BtnP` とモバイルのドローヤー内 `.NavDrawer > .NavLink` は、同じ状態を共有する
- デスクトップのリンクスタイルはすべて `.BtnP` に由来し、追加の外枠はなく、左端はページコンテンツ `.PageW` と揃い、負の margin による補正は不要
- SSGによるプリレンダリングの直接出力とWebクライアントサイドレンダリングに対応

## パラメータとエクスポート

- デフォルトエクスポートは `NavMenu(dom, pop_dom = null, onPick = null)` で、`[init, setActive, unmount]` を返します。`pop_dom` はモバイルドロワーのマウントコンテナで、省略した場合はメニューのルートノードを使用します。
- `init(items, active = 前回の選択)` でリンクリストと現在の項目を設定します。各項目は `[label, href]` で、`active` にはリンクアドレスか 0 からのインデックスを渡せます。
- `setActive(indexOrHref)` で現在の項目を更新し、モバイルドロワーを閉じます。`onPick(href, index, label)` はデスクトップまたはドロワーでクリックされた際にトリガーされ、トリガー前に現在の項目が更新済みで、ネイティブの遷移が阻止されます。
- 名前付きエクスポート `navMenuHydrate(root, pop_dom = $root(), onPick = null)`：事前レンダリングされた `.NavMenu` を引き継ぎます。`pop_dom` のデフォルトはページのルートノードで、アンマウント関数を返します。ボタンやリストが存在しない場合は空の操作関数を返します。
