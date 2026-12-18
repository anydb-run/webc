# @webc.site/cli

`webc` コマンドラインツール。コンポーネント足場の生成、ホットアップデートによるデバッグ、2ステップの独立 Web コンポーネントビルド、npm 不要のコンポーネントダウンロード・インストール、多言語翻訳コンパイル、および静的展示サイトの構築を担当。

各サブコマンドはモジュールとしてパスでエクスポートされており、NodeまたはBunのスクリプトからプログラム的に呼び出せます。

## インストール

グローバルコマンドラインツールをインストール（事前に [Bun](https://bun.sh/) のインストールが必要）：

```sh
bun i -g @webc.site/cli
```

## 使い方

単一コンポーネントの作成とプレビュー、または全表示サイトのプレビュー：

```sh
# ui/Alert 配下にコンポーネント、スタイル、用語、デモテンプレートを生成
webc new Alert

# 全ライブラリ表示サイトの開発サーバーを起動
webc dev

# 単一コンポーネントのデバッグサーバーを起動
webc dev Copy
```

`webc add api` を実行して、サイトリクエスト、認証コード、ログインポップアップのデフォルト設定をインストールします。初期化に参加する各モジュールは独自の `default.js` を保持し、ローカルで変更した後に再インストールしてもこれらの変更は維持されます。`--force` を使用するとローカルの変更が上書きされます。詳細は [サイト全体の初期化](https://webc.site/zh/ui/api) を参照してください。

2ステップで独立コンポーネントをビルドし、ターゲットディレクトリにダウンロードします。

```sh
# 第1段階：ui/ を可読・相対パス・npmゼロ依存のダウンロード可能なコンポーネントにコンパイル (dist/dl)
webc dl

# 第2段階：dist/dl からCDN/npm公開向けの圧縮版とオンラインURL import対応の成果物 (dist/pub) を生成
webc pub

# デフォルトのnpm CDNからCopyとその依存コンポーネントを src/ui にダウンロード（package.jsonは変更しない）
webc add Copy

# 必要な言語のみダウンロードし、ソースや出力ディレクトリをカスタマイズ
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
```

翻訳し、展示サイトまたは言語パックをビルド：

```sh
# .nt の構文を検証し、@i18n.site/sdk 経由で増分翻訳を実行
webc tran

# 言語パックのみを dist/i18n にコンパイル
webc i18n

# 独立展示サイトをビルド（/c/ オンラインコンポーネントパックと、コンポーネントごとの遅延ロードデモ言語パックを同時にエクスポート）。ローカルプレビューを起動可能。
webc site --preview
```

## コマンドライン引数

### `new <name>`

指定のコンポーネントディレクトリに純関数型コンポーネント足場を生成し、同時に `i18n/<from>/README.md`、`i18n/<from>/_.nt`、`demo/_.js`、`demo/_.styl`、`demo/i18n/<from>/_.nt` を作成。

- `<name>`：必須の位置引数。コンポーネント名
- `--ui-dir`：コンポーネントライブラリのルートディレクトリ。デフォルトは `ui`
- `--from`：ソース言語コード。デフォルトは `zh`

### `dev [comp]`

単一コンポーネントの分離デバッグ、または展示サイト開発サーバーを起動。

- `[comp]`：任意のコンポーネント名。省略時は全サイト表示サービスが起動
- `--ui-dir`：コンポーネントライブラリのルートディレクトリ。デフォルトは `ui`
- `--site-dir`：表示サイトのソースディレクトリ。デフォルトは `site`
- `--conf, -c`：サイト設定ファイルのパス。デフォルトで `<site-dir>/site.nt` を読み込み。
- `--from`：ソース言語コード。デフォルトは `zh`
- `--ext`：サイトルートの拡張子を上書き。
- `--port`：Web デバッグ用ポート。デフォルトは `3000`
- `--host`：リッスンアドレス。デフォルトは `127.0.0.1`

### `dl`

第1段階ビルド：コンポーネントディレクトリを、可読でnpmゼロ依存の独立ESMディレクトリにコンパイル（`<Comp>/_.js`、`<Comp>/_.css`、`<Comp>/i18n/<lang>.js`、共有ランタイム `_/` および `manifest.json`）。

- `--ui-dir`：コンポーネントライブラリのルートディレクトリ。デフォルトは `ui`
- `--from`：ソース言語コード。デフォルトは `zh`
- `--out`：出力ディレクトリ。デフォルトは `dist/dl`
- `--tran`：ビルド前に `tran` 増分翻訳を実行。デフォルトは `false`

### `pub`

第2段階ビルド：`dl` 出力ディレクトリのみを読み取り、ルートに圧縮版 `<Comp>.js`（CSSインライン、`svg/<hash>.js` への重複排除分割、単コンポーネントディレクトリ `i18n/<Comp>/<lang>.js`）および `dl/` サブディレクトリを含む2層のパッケージを生成。

- `--dl`：第1段階ビルドの出力ディレクトリ。デフォルトは `dist/dl`
- `--out`：公開パッケージの出力ディレクトリ。デフォルトは `dist/pub`
- `--name`：生成する `package.json` のパッケージ名。デフォルトは `@webc.site/ui`
- `--ver`：パッケージのバージョン番号を指定。省略時は現在の作業ディレクトリの `package.json` を読み取り、見つからなければ `0.1.0` にフォールバック

### `add <comp..>`

第1段階の `dl` 成果物からnpmゼロ依存コンポーネントと推移的依存先を目標ディレクトリにダウンロード。ホストの `package.json` は変更せず、出力ディレクトリで `cache.csv` を維持してローカル手動編集ファイルを検護（ローカル修正を検出時はデフォルトでスキップし、上書きしない）。

- `<comp..>`：必須の位置引数。コンポーネント名（`Copy`）、パッケージ限定名（`@scope/pkg@ver/Comp`）、オンラインURLに対応
- `--from, --src`：コンポーネントのソース。npm パック名、ローカルディレクトリ、リモート HTTP アドレスに対応。デフォルトは `@webc.site/ui`。
- `-o, --out`：書き込み先ディレクトリ。デフォルトは `src/ui`
- `--lang`：ダウンロードする言語コード一覧を指定（フォールバックソース言語は常に保持。省略時は利用可能な全言語をダウンロード）
- `--force`：ローカル手動編集ファイルが存在する場合も強制上書き。デフォルトは `false`

多言語対応のコンポーネントは、相対インポートで `$i18n/_.js` に依存します。`webc dl` は、コンポーネントのエントリ、エントリから参照される補助 JS モジュール、および `default.js` 内の `$i18n` マクロをコンパイルします。`webc add` でこのモジュールは自動的にインストールされますが、単独でインストールする場合は `webc add '$i18n'` を使用してください。CDN に公開されると、対応するファイルは `$i18n.js` となります。

### `site [mode]`

`webc site app`、`webc site page`、または `webc site s3` でビルドモードを選択します。省略した場合は `page` がビルドされます。リポジトリ内では `webc site` の代わりに `bun site` を使用できます。

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev/index.html
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
  s3/
    www/
      index.html
      zh/doc/dev/index.html
      favicon.svg
      robots.txt
      sitemap.xml
    assets/<hash>
    mime.json
```

- `app` はモバイルの WebView に適しています。エントリーポイントは `#/zh/doc/dev` 形式のルートを使用します。ページデータ、デモ、用語、コード依存関係はすべて 1 つの JS にまとめられます。スタイルはパッケージに埋め込まれ、システムフォントが使用されます。業務インターフェースは引き続きアプリケーションが提供します。
- `page` は `page/` 全体をサイトのルートディレクトリにデプロイします。各ルートはデフォルトでディレクトリ内の `index.html` を生成し、`/zh/doc/dev` にアクセスするとプリレンダリングされたドキュメントを読み取れます。サイト内遷移では JSON を必要に応じてロードします。404、RSS、サイトマップ、アイコン、および `/c/` コンポーネントパッケージは保持されます。
- `s3` はまず `assets/` 下のオブジェクトを `mime.json` で指定された Content-Type に従って独立リソースドメインにアップロードし、次に `www/` を公開します。リソースドメインはメインサイトからのクロスオリジン読み取りを許可する必要があり、メインサイトの Cookie のドメイン範囲にはリソースドメインを含めないでください。HTML および SEO ファイルはメインサイトに残ります。

公開設定を `site/site.nt` に書き込み、モードを切り替える際はモード名のみを渡します。

```nt
out: dist/site
ui_dir: ui
from: zh
publish: publish.js

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` は 3 つのモードで共通の出力ルートディレクトリです。`ui_dir` でコンポーネントライブラリのディレクトリを、`from` でソース言語を指定します。
- `page.prefix` でリソースパスを指定し、デフォルトは `/a/` です。`/static/` に変更すると、リソースは `page/static/` にも書き込まれます。
- `s3.prefix` には独立リソースドメインとパスを入力します。公開前にサンプルドメインを置き換えてください。`s3.extensionless` を `false` に設定すると、各種ファイルの元の拡張子が保持されます。
- 2 つのウェブモードはいずれも `ext: .html` を設定してページの拡張子を保持でき、`cdn_out` を設定して独立したリソース出力ディレクトリを指定できます。出力ディレクトリは作業ディレクトリからの相対パスとして解決され、ビルド時にクリアされるため、専用のディレクトリを使用してください。
- 最上位で `tran: true` を設定すると、ビルド前に増分翻訳を実行できます。デフォルトでは無効です。

`publish` は `site.nt` と同じディレクトリにある JS 設定ファイルを指し、ビルド時にロードされます。以下の例では、Page に依存関係をバンドルさせ、S3 が jsDelivr から指定バージョンの `icode` をロードするようにしています。Page も同じマッピングを使用する場合は、エクスポートオブジェクトに `page: { importmap }` を追加します。

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- `importmap` のキーはモジュールに正確にマッチさせたり、末尾が `/` のパッケージプレフィックスでサブパスにマッチさせたりできます。プレフィックスマッピングの値も `/` で終わる必要があります。マッピングを省略すると、ローカルの依存関係がバンドルされます。App は常に依存関係をバンドルします。
- デフォルトではディスクに書き込むのみです。ビルド時にアップロードするには、JS 設定の `s3` に `async upload(key, buf, mime)` を追加します。`buf` を `prefix + key` に対応するオブジェクトにそのまま書き込み、Content-Type を `mime` に設定します。ビルダーはアップロード完了を待ち、アップロードが失敗した場合は例外をスローしてください。戻り値は命名には使用されません。
- リソース名は最終コンテンツのハッシュから生成されます。ビルダーはまず参照されているファイルを処理し、次に参照を書き換えて上位ファイルのハッシュを計算します。チャンクがループを形成した場合、ビルドは失敗し、参照チェーンがリスト表示されます。

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` または `-c` でサイト設定ファイルを指定します。デフォルトでは `site/site.nt` が読み込まれます。
- `--preview` を使用すると、ビルド後にプレビューサービスが起動し、リッスンアドレスは `preview.host` と `preview.port` で決定されます。

### `i18n`

ディレクトリ内の全コンポーネント词条をスキャンし、開発環境ではコンポーネントモジュール単位、本番環境では内容ハッシュ集約の言語パッケージをコンパイルして生成。

- `--dir`：スキャン対象ディレクトリ配列。デフォルトは `['ui']`
- `--from`：フォールバックソース言語コード。デフォルトは `zh`
- `--mode`：コンパイルモード。`prod` と `dev` をサポート。デフォルトは `prod`
- `--suffix`：本番パッケージのファイル名サフィックス。空文字列に設定すると生のハッシュ名を出力。デフォルトは `.js`
- `--out`：ローカル出力ディレクトリ。デフォルトは `dist/i18n`
- `--s3`：本番言語パッケージをオブジェクトストレージにアップロードし、返却リンクを `lang_map` に書き込み。デフォルトは `false`
- `--tran`：コンパイル前に `tran` で词条翻訳を呼び出し。デフォルトは `false`
- `--include-demo`：`demo` ディレクトリの词条を含めるか。デフォルトは `false`

### `tran`

まず [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) で単層 `.nt` の構文と補間変数を検証し、その後 [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) を呼び出して词条とドキュメントを翻訳。

- `--dir`：翻訳対象ディレクトリ配列。空で `i18n.nt` が存在する場合は設定ファイルのルールに従って実行
- `-c, --conf`：タスク設定ファイルのパスを指定
- `--from`：ソース言語コード。デフォルトは `zh`
- `-t, --to`：対象言語コード配列を指定。カンマ区切りまたは引数繰り返しに対応
- `--api-conf`：モデルAPI設定ファイルのパス（デフォルトで `I18N_API_CONF` またはシステム設定ディレクトリの `i18n.site/api.nt` を読み取り）
- `-j, --jobs`：全体的な翻訳の最大同時実行数
- `--theirs`：Gitの競合マーカーが存在する場合、マージ側を優先採用。デフォルトは `false`
- `--purge`：対象ディレクトリの翻訳キャッシュを削除して終了。翻訳APIを呼び出さない。デフォルトは `false`
- `--check`：翻訳前に `.nt` の構造検証を実行。`--no-check` でスキップ可能。デフォルトは `true`
- `--plain`：翻訳進捗を強制的に1行ずつ出力。デフォルトではターミナルで進捗バーを自動更新。デフォルトは `false`
- `--quiet`：リアルタイム翻訳進捗の出力を無効化。デフォルトは `false`
- `--retry`：一部ファイルの失敗時の自動補訳リトライ回数、既定 `3`

## プログラミングインターフェース

各サブコマンドモジュールは `@webc.site/cli/cmd/` に配置されています。デフォルトでエクスポートされる関数は、オプションオブジェクトか、位置引数として渡されるパラメータを受け取ります。パラメータ名は、対応するコマンドラインオプションのスネークケース形式です。

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')`。コンポーネントディレクトリを生成し、その絶対パスを返します。
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })`。デフォルトでは `comp` は空、`port` は `3000`、`host` は `127.0.0.1` です。`{ web, url }` を返し、サイト全体モードの場合は正規化された `conf` も含みます。
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`。デフォルトの出力先は `dist/dl` で、`{ out_dir, comp_li, manifest }` を返します。
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`。デフォルトで `dist/dl` を読み込み、`dist/pub` に出力します。パッケージ名は `@webc.site/ui` で、`{ out_dir, name, version, comp_li }` を返します。
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })`。デフォルトのソースは `@webc.site/ui`、出力先は `src/ui` です。`fetchFn` でネットワークリクエストを置き換え可能で、`cdn_li` で CDN ホストのリストを指定できます。`{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }` を返します。
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`。デフォルトで `['ui']` をスキャンし、モードは `prod`、出力先は `dist/i18n` です。`{ manifest, lang_map, asset_li, diag_li }` を返します。
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`。`clear` が true の場合は `{ cleared }` を返し、そうでない場合は SDK の翻訳結果を返します。`on_progress(ev)` は進捗イベントを受け取り、イベントのフィールドには `kind`、`done`、`total`、`hit`、`fail`、`out`、`msg` が含まれます。このモジュールはまた、`progressRender(plain, out)` をエクスポートし、進捗レンダリングのコールバックを返します。
- `cmd/site.js`: `site(cwd)` は、翻訳コールバックとコンポーネント公開コールバックが設定されたサイトビルドタスクを返します。この後、チェーン形式で設定を続け、`build()` を呼び出すことができます。

オプションのデフォルト値は `@webc.site/cli/const.js` に集中しています。これには `DEFAULT_UI_DIR`、`DEFAULT_FROM`、`DEFAULT_OUT`、`DEFAULT_DL_OUT`、`DEFAULT_PUB_OUT`、`DEFAULT_DEST`、`DEFAULT_PKG`、`DEFAULT_SUFFIX`、`DEFAULT_RETRY` が含まれます。

## 設定ファイル

### 翻訳タスク設定 `i18n.nt`

`webc tran` を実行し `--dir` を未指定の場合、作業ディレクトリで `i18n.nt` を探索：

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`：スキャン対象の `i18n` ディレクトリのパスまたはワイルドカードパターン
- `from`：ソース言語コード
- `to`：対象言語コード一覧。省略時はサポート対象の全言語に翻訳

モデルAPI設定 `api.nt`、用語集 `i18n.term.nt`、翻訳キャッシュメカニズムは [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) が統一管理。

### オブジェクトストレージアップロード環境変数

`webc i18n --s3` を実行すると、[@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) を介してコンテンツのハッシュに基づいて言語パッケージがアップロードされます。`--suffix` で拡張子付きオブジェクトか拡張子なしオブジェクトのどちらに書き込むかを決定します。
