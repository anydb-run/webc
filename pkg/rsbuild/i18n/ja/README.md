# @webc.site/rsbuild

Web と [Lynx](https://lynxjs.org/) の双端ビルドを統合する [Rsbuild](https://rsbuild.dev/) プラグインセットと開発サーバーミドルウェア。

Stylus コンパイルとコンポーネント間スタイル制約チェックのマウント、`$i18n` マクロのリアルタイム書き換え、開発時の言語パック要求インターフェースとファイル変更ホットリロード、およびコンポーネントショウケースサイトのリソースインデックスインターフェースを担当。

## 使い方

使用例は [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) にあります：

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// ショウケースサイト開発ミドルウェア付きの Web Rsbuild 設定を生成
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // SSE リロードチャネル付きの Lynx Rsbuild 設定を生成
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// コンポーネントのスタイル規則を検証（_.styl でのコンポーネント間 @import は禁止）
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## インターフェース

### rsbuildConf

`await rsbuildConf(opts)` で完全な Rsbuild 設定オブジェクトを生成：

- 共通オプション：`cwd`、`target`（`'web'` または `'lynx'`）、`entry`、`out_dir`（デフォルト `'dist'`）、`from_lang`、`is_prod`、`manifest`、`define`、`extra_plugins`、`extra_alias`
- Web 専用オプション：`html_template`、`dist_root`、`asset_prefix`、`clean_dist`
- `target: 'lynx'` を選択すると [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) をロードし、`@webc.site/web`、`clip.js` および `scroll.js` を [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) の対応実装に自動的にリダイレクトし、`all-in-one` チャンキング戦略を構成

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` と常駐イベントストリームパス `I18N_WATCH_PATH`（`'/_i18n_watch'`）はデフォルトエントリからエクスポート：

- `.styl` の変換前に `stylCheck` を実行
- `$i18n` を含む `.js` モジュールの変換時、上位にコンポーネントの `i18n/<from_lang>/_.nt` を特定して `i18nTransform` を呼び出し
- 開発サーバーに `/_i18n/<comp_key>/<lang>.js` のオンデマンドコンパイルインターフェースと `.nt` ファイル監視 SSE プッシュを内蔵

### stylCheck と stylCompile

`@webc.site/rsbuild/stylCheck.js` からインポート：

- `stylCheck(code, file_path)`：`/_.styl` で終わる全ファイルに `@import` 規則が存在しないかチェックし、コンポーネント間参照を発見した場合は構造化エラーをスローし、`_.js` でのインポートを促す
- `stylCompile(code, file_path, compress = false)`：先に `stylCheck` を実行してから、[Stylus](https://stylus-lang.com/) で純粋な CSS 文字列にコンパイル

### pluginLynxReload と lanIpFind

`@webc.site/rsbuild/lynxReload.js` からインポート：

- `pluginLynxReload()`：`RELOAD_PATH`（`'/_webc_reload'`）の SSE エンドポイントを登録し、Lynx の差分エラーフリーコンパイルのたびにホストクライアントへ `data: reload` をプッシュ
- `lanIpFind()`：ローカルホストの最初の非ループバック IPv4 ローカルネットワークアドレスを返し、モバイル端末での QR スキャンやデバッグアドレス入力に使用

### ショウケースサイトツールとプラグイン

`@webc.site/rsbuild/site.js` からインポート：

- `pluginSite({ cwd, ui_dir, from_lang })`：ショウケースサイト開発モードで `/ls/<lang>.json` と `/doc/<Comp>/<lang>.md` をインターセプトし、コンポーネント一覧とドキュメントを動的に返す
- 補助エクスポート：`DEFAULT_SITE`、`siteCompScan`、`siteLangScan`、`docRead`、`briefFromMd`、`lsBuild`、`catalogCodeGen`
