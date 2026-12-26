# @webc.site/rsbuild

webc 向けの [Rsbuild](https://rsbuild.dev/) コンパイルプラグイン、スタイルチェッカー、および共通ブートストラップジェネレーター。

Stylus コンパイルとコンポーネント間スタイル制約チェックの装着、コンポーネント/デモ境界に応じた `$i18n` マクロの書き換え、開発時のオンデマンド言語パックと SSE ホットリフレッシュインターフェースの提供、さらに実行時パスマッピングとブートコードの生成を担当します。

## 使い方

使用例は [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) にあります：

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// WebC Stylus と $i18n コンパイルプラグイン付きの設定を生成
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// コンポーネントのスタイル規則を検証（_.styl でのコンポーネント間 @import は禁止）
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## インターフェース

### rsbuildConf

`rsbuildConf(opts = {})` は、完全な Rsbuild 設定オブジェクトを生成します：

- `cwd`：プロジェクトのルートディレクトリ。デフォルトは `process.cwd()`。
- `entry`：Rsbuild のエントリーポイントオブジェクト。例：`{ index: './ui/Demo/demo/_.js' }`。
- `out_dir`：出力ディレクトリ。`cwd` からの相対パス。デフォルトは `'dist'`。
- `html_template`：ページテンプレートのパス。HTML プラグインが無効化されていない場合にのみ有効です。
- `asset_prefix`：リソースアドレスの接頭辞。省略した場合、Rsbuild のデフォルト値が使用されます。
- `clean_dist`：ビルド前に出力ディレクトリをクリアするかどうか。デフォルトではプロダクションモードで有効。
- `flat_hash`：`true` に設定すると、リソースを出力のルートディレクトリに展開します。12 桁のコンテンツハッシュと `flat_ext_li` で指定された拡張子を使用します。デモプレビューとサイトビルドではこのモードが使用されます。
- `single_bundle`：`true` に設定すると、非同期コードブロックとインラインスタイルを無効にし、画像などのリソースを Data URL に変換して、単一のオフラインパッケージを生成します。
- `imports`：外部依存関係のマッピング。キーはモジュール名または末尾に `/` が付く接頭辞です。一致するインポートは、ネイティブ ESM の外部インポートとして保持されます。
- `flat_ext_li`：`flat_hash` モードで使用する `[js, css, font, svg, png]` の拡張子リスト。デフォルトは `['.js', '.css', '.woff2', '.svg', '.png']`。
- `from_lang`：ソース言語。デフォルトは `zh`。
- `is_prod`：プロダクションモードを有効にするかどうか。デフォルトは `false`。有効にすると `mode: 'production'` が設定され、プラグインに渡されます。
- `manifest` と `demo_manifest`：プロダクションモードの言語パックリスト。`i18nReg` と `i18nDemo` の生成に使用されます。
- `define`：コンパイル時定数の置換テーブル。
- `disable_html`：`true` に設定すると、HTML プラグインが無効になります。
- `emit_manifest`：`true` に設定すると、Rsbuild のマニフェストファイルが生成されます。
- `onI18n`：辞書更新時のコールバック `onI18n(comp_key)`。省略した場合、SSE を介してリフレッシュがブロードキャストされます。
- `extra_plugins`：WebC プラグインの後に追加される Rsbuild プラグインのリスト。
- `extra_alias`：実行時エイリアスの後に追加され、組み込みのマッピングを上書き可能なパスエイリアス。

設定では常に `web` 環境が使用され、監視時には `.git`、`node_modules`、および任意の階層にある `i18n` ディレクトリが無視されます。

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` は、デフォルトのエントリーからエクスポートされます。すべてのフィールドは省略可能です。`cwd` のデフォルトは `process.cwd()`、`from_lang` のデフォルトは `zh`、`is_prod` のデフォルトは `false`、マニフェストのデフォルトは空のオブジェクトです。

開発リクエストの接頭辞 `DEV_I18N_PREFIX` とイベントストリームのパス `I18N_WATCH_PATH` は `@webc.site/rsbuild/const.js` からエクスポートされ、それぞれ `/_i18n/` と `/_i18n_watch` です。プラグインの動作は以下の通りです：

- `.styl` ファイルを変換する前に `stylCheck` を実行し、その後 `@1-/stylus` を介してコンパイルします。
- `.pug` テンプレートを、ブラウザ側で DOM を更新するモジュールにコンパイルします。
- `@webc.site/compile` の `i18nFile` を介して、`$i18n` マクロをインポートするモジュールを変換します。上位から最寄りの `i18n/<from_lang>/_.nt` を特定し、`demo/` ディレクトリの境界で自動的に切り捨て、デモファイルが境界を越えてコンポーネント本体の用語を誤用するのを防ぎます。
- プロダクションモードでは、メインパッケージの用語は `manifest` を通じて `i18nReg` にコンパイルされ、デモパッケージの用語は `demo_manifest` を通じて `i18nDemo` にコンパイルされます。
- 開発サーバーは、`/_i18n/<comp_key>/<lang>.js` のオンデマンドコンパイルインターフェースと `/_i18n_watch` の SSE プッシュを提供します。`.nt` ファイルの変更を監視した後、`onI18n(comp_key)` を呼び出します。省略された場合は、SSE クライアントにブロードキャストされます。

### boot と runtimeMapBuild

`@webc.site/rsbuild/boot.js` からインポート：

- `runtimeMapBuild()`：`@webc.site/rsbuild/css.js` と `@webc.site/pugc/rt.js` の実際のパスを解析し、`{ alias, dl_map }` を返します。`alias` は Rsbuild が実行時のインポートを解析するために使用され、`dl_map` はモジュール名を `[ダウンロードファイル名, 絶対パス]` にマッピングします。
- `i18nBootCode(opts)`：言語ブートストラップコードの文字列を生成します。`opts` は以下のフィールドをサポートします：
  - `ui_root`：コンポーネントディレクトリ。`ui/$i18n/_.js` の特定に使用されます。
  - `lang_li`：利用可能な言語のリスト。
  - `from_lang`：ソース言語。デフォルトは空の文字列。
  - `lang_expr`：初期言語として渡される式文字列。省略された場合、実行時によって検出されます。
  - `lang_hash_li`：サイト全体の言語パックハッシュリスト。渡された場合、`setPacks(lang_base, lang_hash_li)` が生成されます。
  - `lang_base`：言語パックの接頭辞。デフォルトは `'/'`。
  - `dev_watch`：`true` に設定すると、`$i18n/dev.js` から `devWatch` をインポートし、ホットリロードのイベントストリームに接続します。

### stylCheck と stylCompile

`@webc.site/rsbuild/stylCheck.js` からインポート：

- `stylCheck(code, file_path)`：`/_.styl` で終わるすべてのファイルに `@import` ルールが存在しないかチェックします。コンポーネントをまたぐ参照が見つかった場合、`[10, message]` という構造化エラーをスローし、`_.js` 内でインポートするよう促します。
- `stylCompile(code, file_path)`：まず `stylCheck` を実行し、その後 `@1-/stylus` を介して、ネイティブのネスト構造を保持した CSS 文字列にコンパイルします。開発プレビュー、サイトビルド、コンポーネント配信でこのエントリが共有されます。

### スタイルの注入とイベントストリーム

- `css(txt, root = globalThis.document)`：`@webc.site/rsbuild/css.js` からインポート。スタイルテキストを指定されたドキュメントまたは Shadow Root に注入し、コンテナごとに重複を排除。注入された `CSSStyleSheet`、`<style>` 要素を返し、重複または無効な場合は `null` を返す。
- `cssLoad(url, doc = globalThis.document)`：ドキュメントに `url` を指すスタイルシートのリンクを注入し、URL ごとに重複を排除。`<link>` 要素または `null` を返す。
- `sseHub()`：`@webc.site/rsbuild/sse.js` からインポートし、`{ serve, broadcast, close }` を返す。`serve(req, res)` は SSE 応答を引き継ぎ、`broadcast(data = 'reload')` はメッセージをブロードキャストし、`close()` は終了してすべてのクライアントをクリアする。
