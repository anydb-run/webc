# サイトビルドAPI

サイト設定、Markdownドキュメント、コンポーネントデモ、公開リソースをデプロイ可能な静的サイトとしてビルドし、同時にオンデマンド読み込み可能なインタラクティブアイランド、言語パック、サイトマップ、アイコンを出力します。`page`、`app`、`s3` の3モードに対応しています。

`@webc.site/site` から `init` をインポートし、プロジェクトのルートディレクトリを渡します。`init(cwd)` を呼び出すたびに独立したタスクが作成されます。必要に応じて `setXxx` を呼び出した後、`await job.build()` を実行します。デフォルトでは `site/site.nt` を読み込み、ビルドモードは `page` です。すべての設定メソッドは現在のタスクを返すため、チェーン呼び出しが可能です。

## 使用例

デモは [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js) を参照してください：

```js
import { init } from '@webc.site/site'

// 静的ページをビルドして出力し、翻訳と履歴の書き込みは実行しません
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## タスクメソッド

### 入力とビルドモード

- `init(cwd = process.cwd())` で独立したビルドタスクを作成します。
- `setConf(path)` でサイト設定ファイルを指定します。省略した場合、`site/site.nt` を読み込みます。
- `setSiteDir(dir)` でサイトディレクトリを指定します。デフォルトは `site` です。
- `setUiDir(dir)` でコンポーネントディレクトリを指定します。省略した場合、設定の `ui_dir` または `ui` を使用します。
- `setFromLang(lang)` でソース言語を指定します。省略した場合、設定の `from` または `zh` を使用します。
- `setMode(mode)` で `page`、`app`、`s3` のいずれかを選択します。デフォルトは `page` です。
- `setOut(dir)` で出力ルートディレクトリを指定します。省略した場合、設定の `out` を使用します。実際の出力は `<out>/<mode>` に配置され、`s3` の場合はさらにその下の `www` にも配置されます。ビルド時に現在のモードの出力ディレクトリがクリアされます。
- `setCacheDir(dir)` でキャッシュルートディレクトリを指定します。デフォルトは `.cache/webc-site` です。
- `setExt(ext)` でページルートの拡張子を設定します。デフォルトは空文字列で、`app` モードでは常に拡張子が追加されません。
- `setImportmap(enable = true)` で、設定のインポートマップを使用するかどうかを制御します。デフォルトは有効です。
- `setExtensionless(enable)` で静的リソースの拡張子を省略するかどうかを制御します。省略した場合、設定の値を使用します。`s3` モードではデフォルトで省略されます。
- `setTran(enable)` でビルド前に翻訳コールバックを呼び出すかどうかを制御します。省略した場合、設定の `tran` を使用します。
- `setWriteHistory(enable = true)` でページ履歴を書き込むかどうかを制御します。無効にすると、既存の履歴のみが読み込まれます。

### 静的リソース

- `setCdnOut(dir)` でリソースの出力ディレクトリを設定します。
- `setCdnPrefix(prefix)` でリソースのURLプレフィックスを設定します。末尾のスラッシュは自動で補完されます。
- `setSuffix(suffix)` で共通サフィックスを指定します。`setJsSuffix`、`setCssSuffix`、`setJsonSuffix`、`setWoff2Suffix`、`setSvgSuffix`、`setPngSuffix`、`setBinSuffix` で各リソースタイプのサフィックスを個別に上書きできます。
- `setEmit(emit)` でリソースの書き込みをカスタマイズします。`emit(buf, kind, ext, hash)` はリソース内容、タイプ番号、拡張子、内容ハッシュを受け取り、リソースキーを返します。省略した場合、リソースディレクトリに書き込まれ、`s3` モードではさらに `upload(key, buf, mime)` が呼び出されます。
- `setConcurrency(n = 16)` でリソースの並行書き込み数を設定します。

### プレビューとコールバック

- `setPreview(enable)` でビルド後にローカルプレビューサービスを起動します。
- `setHost(host)` と `setPort(port)` でプレビューのリスン先アドレスとポートを指定します。省略した場合、設定の `preview.host` と `preview.port` を使用します。
- `setTranslate(translate)` で翻訳関数を登録します。翻訳が有効な場合、ビルド前に `translate(conf)` が呼び出されます。
- `setPublish(publish)` でコンポーネントの公開関数を登録します。`page` モードでは `publish(conf, cacheDir, version)` が呼び出されます。

## ビルド結果

`await job.build()` は今回のビルドのサマリーを返します。

- `mode`：現在のビルドモード。
- `out_dir` と `cdn_out_dir`：サイトルートディレクトリと静的リソースディレクトリの絶対パス。
- `comp_li`：ビルドに参加したコンポーネント名のリスト。
- `lang_li`：ビルドされた言語のリスト。
- `route_li`：ページ出力パスのリスト。言語プレフィックスは省略されます。
- `lang_hash_li`：各言語の `[i18n_hash, data_hash]` リソースハッシュのリスト。
- `pfx_li`：`[asset, data, i18n, font]` の4種類のリソースプレフィックス。
- `font_math_key`：数式を含むページで使用される数式フォントのアドレス。数式がない場合は空文字列。
- `emit_cnt` と `dedup_cnt`：書き込まれたリソース数と重複排除後のリソース数。
- `page_count`：正規ページ数。言語コピーやリダイレクトページは含まれません。
- `any_math`：数式フォントの読み込みが必要なページが存在するかどうか。
- `favicon_generated`：今回、サイトアイコンが再生成されたかどうか。
- プレビューを有効にした場合、さらに `url` と `server` が返されます。`server.stop()` でサービスを停止します。

## サイト設定

デフォルト設定は `site/site.nt` から取得します。基本フィールド：

```nt
url: https://webc.site
name: WebC
author: WebC
from: zh
out: dist/site
ui_dir: ui
pug: pug
view: view
i18n: i18n
entry: entry
history: history.csv
public: public
publish: publish.js
tran: false
doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

not_found:
  view: http404

css:
  - https://cdn.jsdmirror.com/npm/18s@0.2.26/_.css

math:
  font: https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css

md:
  href_base: https://atomgit.com/anydb/webc/blob/main/
  dir_base: https://atomgit.com/anydb/webc/tree/main/
  img_base: https://atomgit.com/anydb/webc/raw/main/
  ext_blank: true

favicon:
  src: logo.svg
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` はサイトのルートアドレスです。`name` と `author` はページのメタ情報に使用されます。
- `from`、`out`、`ui_dir`、`ext` はビルドのデフォルト値を提供し、タスクメソッドで上書き可能です。
- `pug`、`view`、`i18n`、`entry`、`history`、`public` はサイトディレクトリまたはプロジェクトルートディレクトリからの相対位置です。
- `doc_comp` は Markdown ドキュメントで使用されるコンポーネントを指定します。デフォルトは `Code`、`H1`、`Md`、`O` です。
- `css` はグローバルスタイルシートのリストです。`app` モードでは無視されます。
- `math.font` は数式ページを読み込む際のフォントスタイルシートであり、`md` はドキュメントリンク、目次、画像のベースアドレス、および外部リンクの新ウィンドウ開き動作を制御します。
- `favicon` はサイトアイコンのソースファイル、背景色、余白、名称、およびテーマカラーを制御し、`app` モードではアイコンは生成されません。
- `preview.host` と `preview.port` はプレビューサービスのデフォルト値です。
- `not_found.view` は 404 ページのビューを指定します。省略された場合は `pug/404.pug` の存在がチェックされます。

### 目標設定と公開

`page`、`app`、`s3` セクションはそれぞれ対応するモードの設定を上書きします。`publish` が指す JS モジュールはデフォルトで `{ page, app, s3 }` オブジェクトをエクスポートし、それを対応する目標設定にマージします。

- `prefix` は静的リソースのアドレスプレフィックスを設定します。`page` のデフォルトは `/a/` であり、`s3` はサイトとは異なるオリジンのアドレスに設定する必要があります。
- `cdn_out` は静的リソースの出力ディレクトリを、`suffix` はリソースのサフィックスを、`ext` はページルートの拡張子を設定します。
- `extensionless` はリソースのサフィックスを省略するかどうかを制御します。
- `importmap` は外部依存関係のマッピングを設定します。名称とアドレスは両方とも `/` で終わるか、両方とも `/` で終わらないようにする必要があります。`app` モードではすべての依存関係を事前にバンドルする必要があり、インポートマッピングを保持することはできません。
- `s3.upload` はリソースキー、コンテンツ、MIME タイプを受け取り、静的リソースのアップロードに使用されます。省略された場合はローカルディレクトリに書き込むのみです。

### ナビゲーションとルーティング

`nav` はナビゲーション項目を定義します。各項目には `key`、`href`、およびオプションの `match` が含まれます。`key` は翻訳キーに対応し、`href` はターゲットページの出力パス、`match` は現在の項目がハイライトされるかどうかを判断するために使用されます。

`route` はページのソースと出力を定義します。各項目のフィールドは以下の通りです。

- `src`: ソースファイルのテンプレート。`{lang}`、`{name}`、`{path}` をサポートします。省略された場合は、出力のみを持つページと見なされます。
- `out`: 出力パスのテンプレート。`src` と同じプレースホルダーを使用できます。
- `view`: 表示するビューの名称。デフォルトは `doc` です。
- `ignore`: 無視するファイル名または相対パスのリスト。
- `rss`: `true` に設定するとデフォルトの RSS が追加されます。チャンネル名を指定することも可能です。
- `back`: 戻る先。`out`、翻訳キー `label`、および `mode`（`all` または `mob`）を含みます。
- `href_base`、`dir_base`、`img_base`: ドキュメントリンク、目次、および画像のベースアドレスを上書きします。
- `ext_blank`: 外部リンクを新ウィンドウで開くかどうかを上書きします。

Frontmatter で `publish: false` と設定された Markdown ページはスキップされます。ページは出力パスに基づいて安定した順序で並べ替えられ、同じ出力に対しては最初に一致したソースのみが保持されます。

## 公開ファイル

プロジェクトのルートディレクトリにある `public/` は、ウェブサイトのルートパスに対応します。開発時には Rsbuild によって直接ファイルが提供され、`page` と `s3` をビルドする際にはサイトのルートディレクトリにコピーされます。オフラインの `app` にはこれらのファイルは含まれません。

- サイトアイコンはデフォルトで `site/logo.svg` から読み込まれます。`favicon.src` を使用して、サイト設定ファイルからの相対パスを指定できます。ビルド時にはソースファイルが `public/favicon.svg` としてそのままコピーされ、`favicon.ico`、PNG、およびアプリマニフェストが生成されます。ブラウザは `/favicon.ico` からタブアイコンを読み込みます。
- 開発サーバーはアイコンのソースファイルを監視します。保存されるとアイコンが自動的に再生成され、ページの更新が通知されます。SVG が一時的に解析できない場合は、前のバージョンのアイコンが保持され、修正後に更新が継続されます。
- アプリマニフェストは、192 ピクセルと 512 ピクセル用にそれぞれ透過アイコンとクロップ可能なアイコンを提供します。クロップ可能なアイコンと Apple のタッチアイコンには、`favicon.bg` が背景色として使用されます。`favicon.pad` は 64 ユニットのキャンバスにおける片側の余白を表し、デフォルトは 12 です。クロップ可能なアイコンには少なくとも 14 の余白を確保し、四角い図形の四隅も[円形のセーフエリア](https://www.w3.org/TR/appmanifest/#icon-masks)内に収まるようにします。
- アイコンのソースファイル、サイト設定、および手動で管理する公開ファイルをコミットしてください。`public/` 下で自動生成されるアイコンとアプリマニフェストはコミットする必要はありません。ファイル名はプロジェクトルートディレクトリの `.gitignore` を参照してください。
- 初回起動時には、存在しない `robots.txt` が作成されますが、その後は手動での変更が保持されます。ドメイン名が変更された場合は、中のサイトマップのアドレスも同期して更新してください。
- ドメイン検証ファイルを `public/` に配置できます。サイトマップと RSS はルートに基づいて生成されるため、手動での管理は不要です。

## 補助的なエクスポート

パスに基づいてインポートすると、以下のビルド補助インターフェースも公開されます。

- `@webc.site/site/conf.js` の `confLoad(options)`: `cwd`、`conf`、`site_dir`、`ui_dir`、`from_lang`、`out`、`ext`、`cdn_out`、`cdn_prefix`、`suffix`、`mode`、`extensionless`、`importmap` を引数として受け取り、正規化されたサイト設定を返します。
- `@webc.site/site/dev.js` はデフォルトで開発サーバーの起動関数をエクスポートします。`cwd`、`conf`、`site_dir`、`ui_dir`、`from_lang`、`ext`、`cache_dir`、`port`、`host` を引数として受け取ります。
- `@webc.site/site/route.js` の `routeScan(conf)`: `{ comp_li, lang_li, page_li }` を返します。
- `@webc.site/site/public.js` の `publicCopy({ public_dir, out_dir, worker_file })` は公開ファイルをコピーし、Service Worker をビルドします。`faviconWatch(conf, cache_dir, reload)` はアイコンのソースファイルを監視します。
- `@webc.site/site/history.js` の `historyRead(csv_path)` はページ履歴を読み込み、`historySync(csv_path, item_li, cwd, now_iso?)` は履歴をマージして書き込みます。
- [コマンドラインツール](https://www.npmjs.com/package/@webc.site/cli) には、翻訳とコンポーネント公開のコールバックが設定されています。
