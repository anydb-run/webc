# 軽量 WebGPU ランタイムプリミティブ

WebC 3D アセット向け軽量 WebGPU ランタイムプリミティブ。純粋 JS モジュールで、スタイル・デモを含まず、ファイル単位の直接インポートと tree-shaking に対応する。ディレクトリは責務別に3層構成：ルート層のコアランタイム、`geo/` ジオメトリとパス、`draft/` 製図・パレットとシェーダーフラグメント。

## コアランタイム（ルート層）

- `_.js`：`mount(host, init)`（アダプター、デバイス、デバイス喪失、非同期保活、`onLeave` セーフネット、冪等アンマウントの管理）と `observe(host, onState)`（ビューポート可視性、ページ非表示、スケーリング、モーション低減の統一監視）をエクスポート
- `scope.js`：LIFO リソーススコープファクトリをエクスポート、`[own, slot, dispose, guard]` を返し、非同期初期化失敗のロールバック、可変単一リソーススロットの置換・解放、アンマウント後の新規リソース即時破棄を統一処理
- `loop.js`：駆動ループと `READY`、`SKIP`、`STOP`、`NEXT` 定数をエクスポート、`requestAnimationFrame`、スリープ中のタイマー復帰、モーション低減時のポーズ（`pause_reduced` で明示的に無効化可能）、準備状態切替を統一管理
- `point.js`：`pointHost`、`pointDoc`、`ndcOf`、`pointNdc` をエクスポート、`dom/point.js` ベースでグローバルポインターイベントを再利用し、毎フレーム単一のレイアウト読み取りにマージしてフォーカス喪失・離脱・ビューポート変化時のリセットを統一処理
- `gpu.js`：`SAMPLES`、`DEPTH`、`INDEX_FORMAT`、`STRIDE`、`OVER`、`bufferMake`（バイト数を渡す場合は割り当てのみ、データを渡す場合は同時にアップロード）、`frameMake`（共有バインド 0 の uniform と単一コミット）、`attachMake`、`textureMake`（アップロード失敗時にテクスチャを自動的に破棄）、`canvasRelease`（一時2Dキャンバスをゼロ化して WebKit が速やかにメモリを解放するよう促す）、`pixelScale`、`dirtySync`、`canvasSize` と `contextInit` をエクスポート
- `pipeline.js`：`ADDITIVE`、`solidPipeline`（マルチサンプル深度パイプライン）、`flatPipeline`（バッファレス単一サンプルフラットパイプライン）と `quadPipeline`（単一サンプルパーティクル/フルスクリーントライアングルストリップパイプライン、不透過出力に false を渡すことでブレンドを無効化）をエクスポート
- `solid.js`：単一インデックスメッシュ（単一 `GPUBuffer` に統合）と単一 uniform ブロックのマルチサンプルレンダリングパスをカプセル化、内部で `scope.js` により初期化ロールバックと冪等解放を保証し、`[draw, stop, drop]` を返す
- `target.js`：純2Dキャンバスは `flatTarget` を使用し、深度アタッチを割り当てない。3Dキャンバスは再利用可能なカラーアタッチと深度アタッチを管理し、単一サンプル時はキャンバスに直接書き込み深度アタッチのみを割り当て、フラットフェーズに移行した場合やサイズ変更時には自動的に解放・再構築を行い、割り当て失敗時には既に作成済みアタッチを自動的にロールバックする
- ノードオフスクリーンとページアンロードの複合リスナー `onDetach`、`onLeave` は [dom](../../../dom/i18n/zh/README.md) の `detach.js` を参照

## ジオメトリとパス（`geo/`）

- `geo/strip.js`：退化三角形でストリップを連結し、Safari が `0xffff` リスタートインデックスに遭遇した際に描画全体を破棄する問題を回避
- `geo/svgPath.js`：`strokePath`、`tracePath`、`contourSpans`、`extrudeRibs` をエクスポート、3D ワイヤーフレームオーバーレイで輪郭ストロークと押し出しリブの再利用に供する
- `geo/pen.js`：16×16 16進書順パス射影と隣接画線の重なり区間計算 `writingSpan(from, to)` をエクスポート

## 製図とシェーダーフラグメント（`draft/`）

- `draft/_.js`：共有の作図時間 `DRAFT_DURATION`、`SPACER_RATIO`、`ASSEMBLY_TILT`、`ASSEMBLY_YAW`、`obliqueOffset`、`draftTrack`、共有押し出しカーブ（`EXTRUDE_START`、`EXTRUDE_END`、`EXTRUSION`）、液面波紋（`MENISCUS`）、サブピクセル斜線（`HATCH`）、薄スペーサー着色（`SPACER`）、線引き（`PEN`）、解析線分（`SEGMENT`）、クロス座標軸（`AXES`）、工程グリッド（`GRID`）、液面塗りつぶし（`LIQUID_FILL`）、接触シャドウ（`CONTACT_SHADOW`）およびフィット・ナローフェード（`SEAM_FADE`）を一括エクスポート
- `draft/stack.js`：純計算スタック圧縮関数 `stackPress` をエクスポート、上から下の順序で `[lower, upper, cap, impact]` の純間隔と減衰接触衝撃を計算、3D バッジと文字圧合の再利用に供する
- `draft/letter.js`：ワードマークと立体文字のパラメータオフセット（`YAW` から `PALETTE` まで）、`paramsMake()`、`wordTheme()`、`themeApply()`、およびウェーブ・フォーカス・オフセット定数を統一
- `draft/enamel.js`：共有エナメルシェーディング、断面線、リフトの WGSL フラグメントをエクスポート、[立体ワードマーク](../../../Word3d/i18n/zh/README.md) と [立体文字](../../../Text3d/i18n/zh/README.md) の再利用に供する
- `draft/wgsl.js`：共有シェーダーフラグメント `ROTATE` と `BAND` をエクスポート
- アニメーション進捗、弧度定数、追従関数は [ease](../../../ease/i18n/zh/README.md) を参照。`../ease/_.js` から必要に応じてインポート
