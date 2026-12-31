# 3Dキャンバスと静的フォールバック画像

デフォルトでは WebGPU を直接起動し、プレースホルダー画像の描画もタイムアウト待機も行わない。動画中性が軽減されている、WebGPU が利用できない、初期化または描画が失敗した、デバイスが失われた場合のみ、JS が動的に `<img class="StageFallback">` をマウントし、初フレームの復旧後に自動的に除去する。

```html
<div class="Stage3d Mark" aria-hidden="true"><canvas></canvas></div>
```

```stylus
.Mark
  width 160px

  &>canvas
    inset 0
    width 100%
    height 100%
```

```js
import logo_url from './res/logo.svg'

const unmount = Stage3d(host, poseMake, render, animate, companion, logo_url)
```

- `fallback_url`：JS の `import` 経由で読み込む、静的なフォールバック用 SVG のアドレス。CSS では `::before` や `--stage-image` をもはや使用しない。

- `poseMake()`：このインスタンスのアニメーション状態を作成します。
- `render(device, canvas, pose)`：非同期で `[draw, stop, drop]` を返します。フレームの提出ができない場合、`draw(force, rect)` は `false` を返します。`drop()` は静止期間中に一時的なレンダリング付帯物を解放できます。
- `animate(host, pose, frame, hide, connect)`：駆動ループと入力をバインドし、クリーンアップ関数を返します。`frame(force, rect, idle)` が偽値を返した場合、そのフレームは `SKIP` を返し、静止フレームは `STOP` を返します。`hide?.()` は、ビューポート外へ移動したとき、ページが非表示になったとき、あるいはモーション低減が有効になったときに同期してリセットするために使用します。
- `companion`：オプションの伴走キャンバス（例：[立体ロゴ](../../../Word3d/i18n/zh/README.md)）で、`(device, host, pose)` を受け取り、`[sync, release, reset, connect, rest]`（最後の 2 項目は省略可）を返します。伴走キャンバスが失敗しても、メインアニメーションは引き続き動作します。
- 初回マウント時にモーション低減が有効な場合、コンポーネントはデバイスを要求せず、モーションが再有効化された後に初期化します。デバイスが利用できない、初期化に失敗した、描画に例外が発生した、またはデバイスが失われた場合は静的画像を維持し、自動再試行は行いません。
- イデムポテントなアンマウント関数 `unmount()` を返し、非同期初期化の途中であってもアンマウント時にループは再起動しません。

## 必要に応じてシーンをロード

ホーム画面ビューで `Stage3d/lazy.js` から `lazyStage` をインポートします。レンダラー、メッシュ、シェーダーのインポートをシーンモジュールに含め、デフォルトエクスポートでコンテナを受け取りアンマウント関数を返すマウント関数を定義します。ビューでは静的レイアウトのスタイルを事前に読み込みます。

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

ブラウザが WebGPU を提供していない場合や、ユーザーが動的エフェクトの低減を有効にしている場合は、代替画像のみ表示します。動的エフェクトが復元された後、シーンのロードを開始します。インポートに失敗した場合は代替画像を保持し、アンマウント後に完了したインポートはアニメーションを開始しません。
