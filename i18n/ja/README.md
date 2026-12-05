# webc

Web と Lynx の両対応、フレームワーク不要の関数型コンポーネント体系とビルドツールチェーン。

各コンポーネントは独立ディレクトリにソースコード、スタイル、多言語エントリ、プレビューエントリポイントを格納する。ビルド段階では npm 依存ゼロの、直接ダウンロードして修正したりオンライン URL で `import` したりできるネイティブ ESM 成果物の出力に対応。

[oxc-parser](https://www.npmjs.com/package/oxc-parser) をベースに、コンパイル期に `$i18n` 呼び出しを位置インデックスによる言語パックアクセスに書き換え、言語切り替え時にページリロードなしでその場で UI テキストを更新。

開発時はコンポーネントごとに必要に応じてエントリをロードし、ホットリロードに対応。独立パブリッシュパッケージはコンポーネントごとに該当言語を必要時ロード。サイト全体ビルドでは言語ごとに内容ハッシュファイルへマージし、オブジェクトストレージへのアップロードまたはローカルディレクトリへの書き込みを選択可能。

## インストール

コマンドラインツールのグローバルインストール（事前に [Bun](https://bun.sh/) のインストールが必要）：

```sh
bun i -g @webc.site/cli
```

## 使い方

コンポーネント作成、デモサイトプレビュー起動、2ステップビルドで独立コンポーネントパッケージをビルドして利用プロジェクトにダウンロード：

```sh
# 新コンポーネントスキャフォールド作成
webc new Alert

# 全コンポーネントデモサイトプレビュー起動
webc dev

# 単一コンポーネントの隔離デバッグ起動（Lynx デバッグフローの有効化は任意）
webc dev Copy --lynx

# 第1ステップ：読みやすく npm 依存ゼロのダウンロード可能なコンポーネントを dist/dl にビルド
webc dl

# 第2ステップ：dist/dl からオンライン URL 参照と npm パブリッシュの二層パッケージを dist/pub にビルド
webc pub

# CDN またはローカルディレクトリから npm 依存ゼロでコンポーネントとその依存を src/ui にダウンロード（package.json は変更しない）
webc add Copy Toast -o src/ui

# サイト全体の生産リソースと内容ハッシュ言語パックをビルド
webc build --target all
```

ブラウザやフロントエンドコードからも、第2ステップのビルド成果物をオンライン URL 経由で直接インポート可能：

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## パッケージ構成

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli)：コマンドラインツール。スキャフォールド、デバッグ、翻訳、2ステップビルド、npm 依存ゼロダウンロード、サイト全体パッケージングの流れを統合
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile)：`$i18n` の AST コンパイラ、インポート依存スキャナ、`.nt` 言語パックのビルド検証ツール
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n)：多言語状態管理、グローバル・クロスインスタンスバス、タブ間ブロードキャスト、Web/Lynx 両端ランタイムローダー
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild)：Web と [Lynx](https://lynxjs.org/) のビルド設定を統一する [Rsbuild](https://rsbuild.dev/) プラグインとデモサイトミドルウェア
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web)：ブラウザのネイティブノード操作、スタイル注入、イベントバインド、クリップボード、バーチャルスクロールバーのプリミティブ
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx)：Lynx Element PAPI に基づく Web/Lynx 両端のノードプリミティブとメイン・バックグラウンドスレッド間ブリッジ
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx)：極シンプル純関数リアクティブ値コンテナと導出サブスクリプションプリミティブ

## コンポーネントディレクトリ

各コンポーネントは `ui/<コンポーネント名>/` に配置され、ランタイムとドキュメントリソースをすべて自己完結的に格納：

- `_.js`：コンポーネントのメインエントリポイント。マウント関数 `(dom, ...args) => unmount` をエクスポート
- `_.styl`：[Stylus](https://stylus-lang.com/) スタイル。コンポーネントのルートクラス名スコープ内に記述し、コンポーネント間の `@import` は行わない
- `i18n/<言語>/_.nt`：単層フラットなキーバリューエントリ。[bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) テンプレート補間に対応
- `i18n/<言語>/README.md`：コンポーネント説明ドキュメント。最初の行の見出しはデモサイトインデックスの要約に使用
- `demo/`：独立プレビューエントリ。独立ダウンロードパッケージビルド時に自動的に無視

## ビルトインコンポーネント

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box)：ラベルと複数行の記述付きのコンテナカード
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy)：ワンクリックコピーボタン。状態通知と自動リセット付き
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n)：ドロップダウン言語セレクター
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll)：プラットフォーム横断のカスタムフローティングスクロールバーコンテナ
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab)：状態切替タブパネル
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast)：上部ライト通知。自動閉じる、キュー差し替え、Esc キーで閉じるに対応

## 翻訳設定

`webc tran` を実行するかビルドコマンドに `--tran` を渡すと、[@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) を通じて `.nt` エントリとドキュメントを翻訳。

リポジトリルートディレクトリの `i18n.nt` 例：

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`：スキャン翻訳対象ディレクトリのワイルドカード
- `from`：ソース言語コード
- `to`：対象言語コードのリスト。省略時はツールに組み込まれた全対象言語へ翻訳

各サブパッケージのインターフェース説明とコマンドラインの完全なパラメータ一覧は [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli) ドキュメントを参照。
