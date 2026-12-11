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

`rsbuildConf(opts)` は完全な Rsbuild 設定オブジェクトを生成します：

- 共通オプション：`cwd`、`entry`、`out_dir`（デフォルト `'dist'`）、`from_lang`、`is_prod`、`manifest`、`demo_manifest`、`define`、`extra_plugins`、`extra_alias`
- 出力とページ関連オプション：`html_template`、`asset_prefix`、`clean_dist`、`disable_html`、`emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` とイベントフローパス `I18N_WATCH_PATH`（`'/_i18n_watch'`）、および補助関数 `compDirFind`、`devLangLoad` をデフォルトエントリからエクスポート：

- `.styl` の変換前に `stylCheck` を実行
- `$i18n` を含む `.js` モジュールを変換する際、上位で最も近い `i18n/<from_lang>/_.nt` を特定する（`demo/` ディレクトリの境界で自動的に切り捨て、デモファイルがコンポーネント本体の語彙を跨界で誤用するのを防止）
- 本番モードではメインバンドルの語彙は `manifest` を介して `i18nReg` にコンパイルされ、デモバンドルの語彙は `demo_manifest` を介して `i18nComp` にコンパイルされる。開発サーバーには `/_i18n/<comp_key>/<lang>.js` のオンデマンドコンパイルインターフェースと `.nt` ファイル監視 SSE プッシュが内蔵されている

### boot と runtimeMapBuild

`@webc.site/rsbuild/boot.js` からインポート：

- `runtimeMapBuild()`：`@webc.site/i18n` と組み込み CSS インジェクターの実際のパスを解析し、Rsbuild の `alias` と `dl` 構築用の `dl_map` を同期的に返す
- `i18nBootCode(opts)`：共有の `langConf` と `/_i18n_watch` 開発監視用のブートコードを生成

### stylCheck と stylCompile

`@webc.site/rsbuild/stylCheck.js` からインポート：

- `stylCheck(code, file_path)`：`/_.styl` で終わる全ファイルに `@import` 規則が存在しないかチェックし、コンポーネント間参照を発見した場合は構造化エラーをスローし、`_.js` でのインポートを促す
- `stylCompile(code, file_path, compress = false)`：先に `stylCheck` を実行してから、[Stylus](https://stylus-lang.com/) で純粋な CSS 文字列にコンパイル
