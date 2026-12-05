# @webc.site/compile

[oxc-parser](https://www.npmjs.com/package/oxc-parser) と [magic-string](https://www.npmjs.com/package/magic-string) を基盤とするフロントエンドのコンパイル時ツールライブラリ。

3つの主要なコンパイルタスクを処理する：コンポーネント内の `$i18n` 呼び出しの書き換え、`.nt` 翻訳エントリの検証とコンパクトな言語パックへのパッケージ化、ソースコードの相対パスおよびサードパーティ製パッケージの依存関係のスキャン。

## 使用方法

デモは [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js) より：

```js
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nTransform } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/deps.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

const SRC =
  "import { $i18n } from '@webc.site/i18n'\n" +
  "import { $txt } from '@webc.site/web'\n" +
  "import helper from './helper.js'\n\n" +
  'export default (el, name) =>\n' +
  '  $i18n((hello) => {\n' +
  '    $txt(el, hello(name) + helper())\n' +
  '  })\n'

// $i18n コールバック関数を本番環境用の配列インデックスアクセスに変換し、ソースマップを生成
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// ソースコードの相対モジュールパスとサードパーティ製 npm パッケージ名を抽出
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Web ESM と Lynx JSON の言語パックをそれぞれ検証して構築
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: 你好，$[name]\n'
  )
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/en/_.nt'),
    'hello: Hello, $[name]\n'
  )

  await checkNt({ dir_li: ['ui'], cwd: work_dir, from_lang: 'zh' })
  const web_res = await compileNt({
      dir_li: ['ui'],
      cwd: work_dir,
      from_lang: 'zh',
      target: 'web'
    }),
    lynx_res = await compileNt({
      dir_li: ['ui'],
      cwd: work_dir,
      from_lang: 'zh',
      target: 'lynx'
    })

  console.log(
    'web assets:',
    web_res.asset_li.map((a) => a.filename)
  )
  console.log(
    'lynx assets:',
    lynx_res.asset_li.map((a) => a.filename)
  )
} finally {
  rmSync(work_dir, { recursive: true, force: true })
}
```

## インターフェース

### i18nTransform

`@webc.site/compile` のデフォルトエントリからエクスポート。シグネチャは `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`：

- `@webc.site/i18n` からの `$i18n` インポートと呼び出しを `i18nReg`（本番モード）または `i18nDev`（開発モード）に置き換える
- コールバックがアロー関数であり形参がすべて純粋な識別子であることを検証し、スコープチェーン内で遮蔽されていないパラメータ参照を安全に書き換える（`{ hello }` -> `{ hello: _l[0] }` などのオブジェクト簡略プロパティ展開に対応）
- `{ code, map, changed }` を返す。`$i18n` に触れていない場合は `changed: false` をそのまま返す

### 独立コンポーネントのパッケージ化変換

`@webc.site/compile` のデフォルトエントリから同様にエクスポート：

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`：`$i18n(...)` を独立 ESM ランタイム呼び出し `i18nComp(import.meta.url, ...)` に書き換える
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`：第1段階の成果物内の `cssLoad` と `../` 相対インポートを公開用ルートディレクトリ構造に書き換え、圧縮 CSS と重複排除済み `./svg/<hash>.js` 参照を注入し `./i18n/<comp>/` をリダイレクトする

### ファイルパスユーティリティ

`@webc.site/compile/fs.js` からインポート：

- `posNorm(path_str)`：POSIX 正スラッシュパスに統一変換
- `realDir(path_str)`：シンボリックリンクを解決した後の実際のディレクトリパスを正規化
- `isDir(path_str)`：パスが存在しディレクトリであることを判定

### compileNt

`@webc.site/compile/nt.js` からインポート。指定ディレクトリ内の `i18n/<言語>/_.nt` 词条をスキャンし、[@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) と [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) 経由で言語パックにコンパイル：

- 設定 `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }` を受け取る
- `target: 'web'`（デフォルトエクスポートの ESM 配列とアロー関数モジュールを出力し、必要に応じて最小限の HTML エスケープを内蔵）および `target: 'lynx'`（コンパクトな JSON フラグメント配列を出力）に対応
- 開発モードでは `<comp_key>/<lang>.js` にて単一コンポーネントパックを出力。本番モードでは言語ごとに全コンポーネントを集約し SHA-256 の先頭12桁 base64url をファイル名に使用。欠落词条はソース言語の値で自動的にフォールバック補完され `diag_li` に記録される
- `{ manifest, asset_li, diag_li }` を返す

### checkNt

`@webc.site/compile/nt.js` からインポート。静的構造と構文の事前チェックを実行：

- 設定 `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }` を受け取る
- 各言語ディレクトリ内に `_.nt` ファイルを最大1つまでしか存在させず、キー名が識別子規範に適合し値が文字列または文字列配列のみに限定されることを強制し、[bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) の変数スロットの合法性を検証する

### importScan

`@webc.site/compile/deps.js` からインポート。`importScan(code, file_path = 'input.js')` は静的 `import` とリテラルの動的 `import()` を解析：

- `{ rel_li, pkg_li }` を返し、自動的に重複を排除して `node:` と `bun:` の組み込みプロトコルをフィルタリング。`webc add` によるコンポーネント依存関係の再帰解析とパッケージ名収集に使用

### エラーコードと定数

`@webc.site/compile/const.js` からインポート：

- 数値エラーコード：`ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- モードとターゲットの定数：`MODE_DEV`、`MODE_PROD`、`TARGET_WEB`、`TARGET_LYNX`、`IDENT_RE`
