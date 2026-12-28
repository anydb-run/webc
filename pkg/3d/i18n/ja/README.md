# @webc.site/3d

WebC 3Dアセット向けのWGSL圧縮器、Rspackローダー、WebGPU検証ベンチマークCLIツール。ランタイム依存はゼロで、ブラウザでのデコードは不要です。

コンポーネントプレビューとサイトビルドでシェーダー圧縮のロジックを共有します。プレビューのエントリはメモリ内で生成され、一時スクリプトは書き込まれません。スクリプトは、デフォルトで `import pack from '@webc.site/3d'` をエクスポートすることで圧縮器を使用します。

## インストールと自動圧縮

オプションの開発依存としてインストール：

```sh
bun i -D @webc.site/3d
```

プロジェクトに `@webc.site/3d` がインストールされている場合、`@webc.site/rsbuild` は本番ビルド時に `@webc.site/3d/loader.js` を自動的に使用してすべての `*.wgsl.js` ファイルを圧縮します。このパッケージが未インストールのサイトには一切影響しません。

## コマンドライン

- `webc-3d mesh <アセットディレクトリ...>`：生成されたインデックス、セグメント境界、および Safari 互換性をチェックし、ブラウザを開く必要はありません
- `webc-3d pack <shader.wgsl.js> [-o <out>]`：シェーダーを圧縮し、raw / gzip / Brotli のサイズと圧縮率を出力
- `webc-3d check <shader.wgsl.js...>`：`--browser chrome|webkit|safari|both|all` でブラウザを選択（既定は `chrome`、`both` はヘッドレス `chrome` とオフスクリーン `webkit`）、展開形と圧縮形の両方をコンパイルし、エラーまたは警告がある場合はゼロ以外のステータスで終了
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`：アセットディレクトリ内の `bench.js` を読み込み、シェーダーのサイズ、初期化、CPU 及び WebGPU の所要時間を計測
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`：`bench.js` に従い各ステージのスクリーンショットをエクスポート、`--diff` を指定するとピクセル誤差の統計を出力
- `webc-3d preview <assetDir> [-p 3200]`：明暗背景の切り替えとフレームレート表示を備えたリアルタイムプレビューサービスを起動
- `webc-3d audit <target>`：ビルドディレクトリまたは URL を検査。既定はヘッドレス `chrome`、`--browser webkit` で macOS オフスクリーン WebKit、`--browser both` でヘッドレス・デュアルエンジンを使用可能。`--paths` でページ、`--viewports` でビューポート、`--wait` で準備完了後の待機ミリ秒数を指定。立体タイトル付きのトップページはアウトライン完了後にグリフのコントラストを検証（URL モードでは初期読み込みエラーをキャプチャできない）
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` でコンポーネントを直接検収し、サイトビルドとページ監査をスキップする。アニメーションを単体で確認する場合は `webc-3d preview ui/Captcha3d` を実行し、画面をクリックして再生できる。コンポーネントの `bench.js` は `cssHeight` で高さを指定でき、`fixture()` で Bun 上でサンプルバイトを生成し、ブラウザ側の `poseMake(data)` がそのサンプルを受け取る。
- `webc-3d verify <ビルドディレクトリ> <アセットディレクトリ...> -o <出力ディレクトリ>`：納品前にメッシュ、シェーダー、ベンチマーク、キーフレーム、実ページを検査。同一実行内でヘッドレスブラウザ1台または Safari 自動化ウィンドウを再利用し、終了・エラー・シグナル受信時に解放。既定はヘッドレス・デュアルエンジン `both`（`chrome` ＋ オフスクリーン `webkit`）、`--browser safari` または `all` を明示指定した場合のみ実 Safari ウィンドウを起動。`WEBC_SAFARI_DRIVER=mcp` でシステム MCP ドライバーを、`WEBC_SAFARI_DRIVER=tp` で技術プレビュー版の単独検証に対応。失敗時はゼロ以外のステータスを返す
- オフスクリーン `webkit` ドライバーのソースは `native/webkit/` にあり、初回実行時に `zig cc`（フォールバックは `/usr/bin/clang`）で自動的にコンパイルし、`.cache/webkit-runner` にキャッシュ
- Safari 自動化が未許可の場合、ツールは非対話的な認可の試行のみを行う；権限不足またはパスワード入力が要求された場合は、即座にエラーを返す

## シェーダー制約

- 英語の識別子、10進浮動小数点定数、行コメントのみを使用すること。ブロックコメントは圧縮を失敗させます
- エントリ名（`vertex`、`fragment`、`flatVertex`、`flatFragment`、`compute`）、属性名、ベクター成分を保持
- 圧縮ルールを変更した後は、`webc-3d check` と `webc-3d shot --diff` を使用してコンパイルと画面の等価性を検証
