# 軽量 WebGPU ランタイムプリミティブ

WebC 3D アセット向け軽量 WebGPU ランタイムプリミティブ。純粋 JS モジュールで、スタイル・デモを含まず、ファイル単位の直接インポートと tree-shaking に対応する。ディレクトリは責務別に3層構成：ルート層のコアランタイム、`geo/` ジオメトリとパス、`draft/` 製図・パレットとシェーダーフラグメント。

## コアランタイム（ルート層）

- `_.js`：`mount(host, init)`（アダプター、デバイス、デバイス喪失、非同期保活、`onLeave` セーフネット、冪等アンマウントの管理）と `observe(host, onState)`（ビューポート可視性、ページ非表示、スケーリング、モーション低減の統一監視）をエクスポート
- `scope.js`：LIFO リソーススコープファクトリをエクスポート、`[own, slot, dispose, guard]` を返し、非同期初期化失敗のロールバック、可変単一リソーススロットの置換・解放、アンマウント後の新規リソース即時破棄を統一処理
- `loop.js`：駆動ループと `READY`、`SKIP`、`STOP`、`NEXT` 定数をエクスポート、`requestAnimationFrame`、スリープ中のタイマー復帰、モーション低減時のポーズ（`pause_reduced` で明示的に無効化可能）、準備状態切替を統一管理
- `point.js`：`pointHost`、`pointDoc`、`ndcOf`、`pointNdc` をエクスポート、`dom/point.js` ベースでグローバルポインターイベントを再利用し、毎フレーム単一のレイアウト読み取りにマージしてフォーカス喪失・離脱・ビューポート変化時のリセットを統一処理
- `gpu.js`：`SAMPLES`、`DEPTH`、`INDEX_FORMAT`、`STRIDE`、`OVER`、`bufferMake`、`attachMake`、`textureMake`（アップロード失敗時はテクスチャを自動破棄）、`canvasRelease`（一時 2D キャンバスをゼロ化して WebKit による即時リカバリーを促す）、`pixelScale`、`dirtySync`、`canvasSize`、`contextInit` をエクスポート
- `pipeline.js`：`ADDITIVE`、`solidPipeline`（マルチサンプル深度パイプライン）、`flatPipeline`（バッファなし単一サンプル平面パイプライン）、`quadPipeline`（単一サンプル粒子／フルスクリーントライアングルストリップパイプライン）をエクスポート
- `solid.js`：単一インデックスメッシュ（単一 `GPUBuffer` に統合）と単一 uniform ブロックのマルチサンプルレンダリングパスをカプセル化、内部で `scope.js` により初期化ロールバックと冪等解放を保証し、`[draw, stop, drop]` を返す
- `target.js`：再利用可能なマルチサンプルカラー/深度アタッチメントを管理、フラットフェーズへの遷移またはサイズ変化時に自動解放・再構築、割当失敗時は既に構築済みアタッチメントを自動ロールバック
- ノードオフスクリーンとページアンロードの複合リスナー `onDetach`、`onLeave` は [dom](../../../dom/i18n/zh/README.md) の `detach.js` を参照

## ジオメトリとパス（`geo/`）

- `geo/strip.js`：退化三角形でストリップを連結し、Safari が `0xffff` リスタートインデックスに遭遇した際に描画全体を破棄する問題を回避
- `geo/svgPath.js`：`strokePath`、`tracePath`、`contourSpans`、`extrudeRibs` をエクスポート、3D ワイヤーフレームオーバーレイで輪郭ストロークと押し出しリブの再利用に供する
- `geo/pen.js`：16×16 16進書順パス射影と隣接画線の重なり区間計算 `writingSpan(from, to)` をエクスポート

## 製図とシェーダーフラグメント（`draft/`）

- `draft/_.js`：共有製図時間 `DRAFT_DURATION`、`SPACER_RATIO`、`ASSEMBLY_TILT`、`ASSEMBLY_YAW`、`TILT_BASE`、`TILT_SPAN`、`TILT_SETTLE`、`TILT_BACK`、`OBLIQUE_ANGLE`、`obliqueOffset`、`draftTrack`、共有押し出しカーブ（`EXTRUDE_START`、`EXTRUDE_END`、`extrusion`、`EXTRUSION`）、液面ウェーブ（`MENISCUS`）、サブピクセル斜線（`HATCH`）、薄スパー層シェーディング（`SPACER`）、ストローク（`PEN`）、解析線分（`SEGMENT`）、十字座標軸（`AXES`）、エンジニアリンググリッド（`GRID`）、液面フィル（`LIQUID_FILL`）、接触シャドウ（`CONTACT_SHADOW`）、フィットナローエッジフェード（`SEAM_FADE`）を統一エクスポート
- `draft/stack.js`：純計算スタック圧縮関数 `stackPress` をエクスポート、上から下の順序で `[lower, upper, cap, impact]` の純間隔と減衰接触衝撃を計算、3D バッジと文字圧合の再利用に供する
- `draft/letter.js`：ワードマークと立体文字のパラメータオフセット（`YAW` から `PALETTE` まで）、`paramsMake()`、`wordTheme()`、`themeApply()`、およびウェーブ・フォーカス・オフセット定数を統一
- `draft/enamel.js`：共有エナメルシェーディング、断面線、リフトの WGSL フラグメントをエクスポート、[立体ワードマーク](../../../Word3d/i18n/zh/README.md) と [立体文字](../../../Text3d/i18n/zh/README.md) の再利用に供する
- `draft/wgsl.js`：共有シェーダーフラグメント `ROTATE` と `BAND` をエクスポート
- アニメーション進捗、弧度定数、追従関数は [ease](../../../ease/i18n/zh/README.md) を参照。`../ease/_.js` から必要に応じてインポート
