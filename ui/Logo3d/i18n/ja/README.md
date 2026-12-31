# 公式サイトホームの3Dロゴ

平面アウトラインストローク、斜線ハッチング、セラミック多層リキッドインジェクション、3Dワイヤーフレーム押し出し、メイン面リキッドインジェクション、およびそれに続く斜めカットイン・バウンドホバー・クリックリプレイを備えた3Dロゴに対応。[Stage3d](../../../Stage3d/i18n/zh/README.md) 経由で静止画とキャンバスを切り替え、[wgpu](../../../wgpu/i18n/zh/README.md) をベースに WebGPU レンダリングを駆動。デバイスが利用不可の場合やモーション軽減が有効な場合は、組み込み SVG を表示する。

容器は `Stage3d` と `Logo3d` を同時に宣言し、キャンバスを最初の子要素として配置すること。スタイルでコンテナの幅を指定する。フォールバックの SVG は JS の `import` 経由で [Stage3d](../../../Stage3d/i18n/zh/README.md) に渡され、動的効果を軽減する設定が有効・WebGPU が利用できない・エラーが発生した場合にのみマウントされる。

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// オプション：立体ロゴを同期駆動
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`：`host` はキャンバスを含むコンテナ、`companion` は任意の伴走コンポーネント（例：[立体ロゴ](../../../Word3d/i18n/zh/README.md)）。
- ロゴマークを同期して渡すと、メインタイトルと概要が同時に書き始められ、中空の基準線が書き進みに応じて伸びていく。下書きがその場で斜線を展開し、その後やや低い中間スペーサーとより高い斜線なしの中空の上部スケルトンが持ち上がる。続いて時間差で液体を注入し、下書きに落下する。アイコンをクリックして再生。テキストの総時間は [アニメーションタイムテーブル](../../js/timing.js) の `TITLE_DRAW` で調整し、アイコンの飛び込み速度には影響しない。
- 冪等アンマウント関数 `unmount()` を返す。呼び出し後、ループを停止し、ポインターのバインドを解除して GPU リソースを解放する。
