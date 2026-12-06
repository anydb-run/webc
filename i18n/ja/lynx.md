# Lynx クロスプラットフォームデバッグとデスクトップビルドガイド

本リポジトリでは、React を使用しない Lynx Direct Element PAPI とデュアルスレッド（MTS / BTS）方式を採用し、同一の `ui/<Comp>/_.js` から Web と `main.lynx.bundle` の両方を生成します。

## 1. Web / Lynx 両プラットフォームの動作原理

- レンダリングプリミティブの対応関係（[pkg/lynx/](../../pkg/lynx/) を参照）：
  - `$div` / `$b` / `$span` / `$a` -> `__CreateView`
  - `$img` -> `__CreateImage`；`$scroll` -> `__CreateScrollView`
  - `$txt(el, str)` は `WeakMap` 内で内部の `__CreateText` + `__CreateRawText` ノードを管理し、マイクロタスク `__FlushElementTree` に処理を集約します
  - `$on(el, evt, fn)` は `WeakMap` を基盤に `__AddEvent` を多重化し、同一イベントで既存のコールバックが上書きされるのを防ぎます
- スタイルの境界（`_.styl`）：
  - 基本的な class セレクター（`.Root`、`.Root > .Child`、`.Root.Active`）を優先して使用します
  - Lynx テンプレートエンコーダーがルールグループ全体を破棄するのを避けるため、Lynx のアクティブ／状態クラス（`.Pop.A`、`.Open`、`.Hide` など）と Web 固有の疑似クラス（`:hover`、`:focus-within`）を同一のカンマ区切りセレクターグループにまとめることは禁止します
  - コアとなるインタラクションとレイアウトは、タグ名セレクター、`:has()`、`::backdrop`、`::-webkit-scrollbar` などの Web 固有機能に依存しません

## 2. 開発デバッグとホットリロードのブリッジ

- 単一コンポーネントで Web + Lynx の両環境デバッグを開始：

```sh
bun dev Copy --lynx
```

- ターミナルにはローカルマシンとローカルエリアネットワーク（LAN）の bundle アドレスが出力され、実機の Lynx Explorer で QR コードをスキャンするかアドレスを入力してプレビューできます：
  - `http://127.0.0.1:3001/main.lynx.bundle`
  - `http://<LAN_IP>:3001/main.lynx.bundle`
- 自動リロードチャネル `/_webc_reload`：
  - [lynxReload.js](../../pkg/rsbuild/src/lynxReload.js) は Lynx 開発サーバーで SSE エンドポイント `/_webc_reload` を提供します
  - 差分再コンパイルがエラーなく完了すると `data: reload` をブロードキャストし、[main.js](../../desktop/lynxtron/main.js) は `WEBC_LYNX_URL` が設定されている場合に自動で購読してページを更新します

## 3. 4層テストとヘッドレス回帰テスト体系

- 第 1 層（全コンポーネントの Lynx PAPI ヘッドレスランタイム）：[lynx.components.test.js](../../test/lynx.components.test.js) は、`document`/`window`/`localStorage` を無効化した環境で `@webc.site/lynx` をマッピングし、各クロスプラットフォームコンポーネントのマウント、イベントディスパッチ、MTS/BTS のスレッド間をまたぐ言語切り替え、アンマウント時のクリーンアップをカバーします。
- 第 2 層（全コンポーネントの Lynx Bundle とセレクターゲート）：[lynx.components.test.js](../../test/lynx.components.test.js) は、全コンポーネントを対象に `main.lynx.bundle` をビルドしてコンパイル警告を検証し、`.A`、`.Open`、`.Hide`、`.Out`、`.Done` などの機能的な状態セレクターがテンプレートエンコーダーによって削除されることを禁止します。
- 第 3 層（デスクトップ版 Lynxtron のレンダリングとスクリーンショット）：`desktop/lynxtron/` で `WEBC_LYNX_URL` を設定して起動します。`WEBC_SHOT=<path>` と `WEBC_SHOT_MS` を併用すると、最初のフレームのレンダリング後に自動でスクリーンショットを撮影して終了できるため、デスクトップの実エンジンによるビジュアルリグレッションに便利です。
- 第 4 層（実機の Lynx Explorer）：`bun dev <Comp> --lynx` と `bun run build -- --target all` を使用し、実機でジェスチャー、ネイティブスクロール、システムクリップボードとの連携を検証します。
