# アイコンと同期する立体ワードマーク

メインアイコンと WebGPU デバイス、ポインター入力、フレームループを共有します。ロゴと説明文は同期して一筆ずつ描線され、まず 2 次元の下絵に斜線を引き；下絵はその場に留まり、中間層のスペーサーとより高い上層の立体フレームが中空の骨格で持ち上げられ、その後、時間差でゆっくり液体が注入されます。実体が元の位置に戻ると下絵はフェードアウトします。いずれかの行にホバーまたはタップすると、2 行が同じ位置で一緒に起伏し、アイコンもそれに伴って偏ります。

```pug
.HeroRow
  .Stage3d.Logo3d.HeroMark(aria-hidden="true")
    canvas
  .H1
    h1.Stage3d.Word3d
      canvas(aria-hidden="true")
      span WebC
    .Brief= t.brief
```

```js
import word_svg from '../../ui/Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../../ui/Logo3d/js/const.js'

const unmount = Logo3d(mark, Word3d(track, word_svg, WORD_THEME))
```

親コンテナには `--hero-aspect`（ビューポートの縦横比）のみを設定します。ロゴの SVG ソースは `?raw` を介して JS でインポートされ、配色と線幅は `theme` パラメータで渡されます。`--hero-word` は使用されなくなりました。タイトルと説明文のレイアウトは [Hero](../../../Hero/i18n/zh/README.md) を参照してください。

- SVG グリフ要件：すべての文字を左から右へ 1 つのパスに統合し、カーウンは外輪郭に密着させる。絶対座標の `M/L/H/V/Q/Z` のみを使用し、クローズする。水平方向の範囲は互いに重ならないこと。0%・55%・100% の 3 色縦方向グラデーションを使用。最初の `<use>` では `y` で圧縮厚みと側面色を指定し、2 回目で文字面を描画する。色はすべて 6 桁の 16 進数。
- 同期関数 `track(out, pose)`：[字標パラメータ](../../../wgpu/draft/letter.js) で定義されたオフセット量を書き込み、[立体概要](../../../Text3d/i18n/zh/README.md) の進捗（0 から 1）を返す。
- [成形進捗](../../js/form.js) はデフォルトで `form(out, t)` を呼び出す。ここで `t` は 0 から 1 の総進捗である。アイコンの組み立てまたは解体に追従させる場合は、[組み立て関数](../../js/assembly.js) の `stack(out, gap, spacer, layer, frame, fill)` と `assembly(out, time, paper, face, written = 1)` を呼び出す。`assembly` は `FORM` を返し、これを概要に直接渡すことで書きの同期が実現できる。`written` は書き終りの時刻を指定する。
- `HATCH` は下書きの斜線進捗を制御し、`GAP` と `SPACER` は中間層のスペーサー間隔とインク注入を制御し、`FRAME` は斜線なしの上層の中空フレームの厚さを制御し、`FILL` は主インク面を制御し、`LAYER` は文字面と下書きの距離を制御する。[投影パラメータ](../../js/projection.js) 中の `CLEARANCE` は主タイトルの浮遊高さを増やすのみで、単位は文字高さである。
- `SWEEP` は折面の伝播を制御する。`PULL`、`DUST`、`CLOCK` はアイコン側の応力と粒子を制御し、静止時はゼロに戻る。
- ロゴと立体説明文は並行初期化に対応しており、パラメータが安定したら送信を停止します；動的効果をオフにしたり、ビューポートから離れたり、デバイスが失われたりした場合は、非表示の字形と完全な説明文を復元します。
