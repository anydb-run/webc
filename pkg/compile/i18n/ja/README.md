# @webc.site/compile

OXC を使用して JS を解析し、eslint-scope でインポートバインドを識別し、MagicString でソースコードを書き換えてソースマップを生成します。

3つの主要なコンパイルタスクを処理する：コンポーネント内の `$i18n` 呼び出しの書き換え、`.nt` 翻訳エントリの検証とコンパクトな言語パックへのパッケージ化、ソースコードの相対パスおよびサードパーティ製パッケージの依存関係のスキャン。

## 使用方法

デモは [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js) より：

```js
import { mkdirSync, mkdtempDisposableSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nFile } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/dep_li.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-compile-'))
const cwd = tmp.path,
  dir = join(cwd, 'ui/Demo'),
  file = join(dir, '_.js'),
  src =
    "import { $i18n } from '../$i18n/_.js'\n" +
    'export default (el, name) => $i18n(hello => { el.textContent = hello(name) })'

for (const [lang, text] of [
  ['zh', 'こんにちは、'],
  ['en', 'Hello, ']
]) {
  const folder = join(dir, 'i18n', lang)
  mkdirSync(folder, { recursive: true })
  writeFileSync(join(folder, '_.nt'), 'hello: ' + text + '$[name]\n')
}

await checkNt(['ui'], cwd)
const { manifest, asset_li } = await compileNt(['ui'], { cwd }),
  { code } = await i18nFile(src, file, cwd, 'zh', { mode: 'prod', manifest })

console.log(code, importScan(code, file))
console.log(asset_li.map(({ filename }) => filename))
```

## インターフェース

### i18nFile

`@webc.site/compile` からインポートします。コンパイラは `$i18n/_.js` からの相対インポートによる `$i18n` を識別し、インポートエイリアスもサポートします。内層関数内で同名のパラメータやローカル変数はそのまま保持されます。マクロは直接呼び出すことのみ可能で、1 つの矢印関数を受け取ります。マクロを他の変数に代入したり、複数の実引数を渡したり、デストラクティングの形パラメータを使用すると `ERR_MACRO_ARG` がトリガーされます。パラメータ名は必ずソース辞書に存在する必要があります。

- `i18nFile(code, file_path, root, from_lang, options)` の `code` はモジュールのソースコード、`file_path` はモジュールの絶対パス、`root` はコンポーネントのルートディレクトリ、`from_lang` はソース言語です。`options` には `mode`、`manifest`、`demo_manifest` が含まれ、`mode` は `dev`、`prod`、`comp` のいずれか、後者 2 つは `compileNt` によって生成されるマニフェストです。マクロがインポートされていない場合は `undefined` を返し、呼び出し側は原文を保持します。マクロにヒットした場合は `{ code, map }` を返し、独立コンポーネントモード `comp` ではソースマップを生成しないため `map` は `null` です。
- コンパイラは現在のモジュールから上位ディレクトリにソース辞書を探し、`demo/` またはプロジェクトのルートディレクトリまで到達すると停止します。コンポーネントのエントリポイントやサブディレクトリ内のヘルパーモジュールも同じルールに従います。
- 開発モード `dev` はソース辞書でキー名を直接検証し、キー名でデストラクションを行います。`$i18n/dev.js` から `i18nDev` を自動的にインポートします。ホットリロードでエントリの順序を調整できます。`devLangCode` は要求されたコンポーネントと言語のみをコンパイルします。
- 本番のコールバックはソース辞書の数値インデックスでデストラクションします。`copy` のインデックスが 0、`failed` が 2 の場合、コールバック `(failed, copy) => …` は `({2:failed,0:copy}) => …` にコンパイルされます。
- 本番モード `prod` は `manifest` に基づいて `i18nReg` を生成し、`demo_manifest` に基づいてオンラインデモ用として `i18nDemo` を生成します。独立コンポーネントモード `comp` は `i18nComp(import.meta.url, …)` を使用してコンポーネント自体の言語パックを特定します。

`@webc.site/compile/intl/compile.js` からインポートした言語コンパイル支援関数：

- `devLangCode(comp_dir, from_lang, lang)`：コンポーネントのソース辞書と指定言語のエントリを読み取り、開発モードの言語パックモジュールコードを返します。対象言語が欠如している場合はソース言語にフォールバックします。
- `compRead(dir, from_lang)`：コンポーネントの全言語を読み取り、`{ keys, lang_li, fb_li, lang_map }` を返します。ソース辞書がない場合は `undefined` を返します。`keys` はキー名から数値インデックスへのマッピング、`lang_map` は言語から辞書オブジェクトへのマッピングです。

### 独立コンポーネントの公開

`webc dl` は各コンポーネント固有の辞書を直接読み取り、`compAssets` を再利用して言語パックを生成し、再帰スキャンやサブディレクトリエントリの混入を避けます。

`@webc.site/compile/pub.js` から `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])` をインポートします。`code` は公開対象モジュールのソースコード、`comp` はコンポーネント名（省略時は共有ブロックとして処理）、`min_css` は `cssLoad` 呼び出しにインラインするスタイルテキスト、`svg_hash_li` はモジュール先頭にインポートする共有 SVG ハッシュのリストです。関数は書き換え後のソース文字列を返し、ダウンロード版の相対パスを CDN パスに書き換え、CSS と共有 SVG を注入し、インポートした `i18nComp` の呼び出しを `./i18n/<comp>/` に向けます。

コンポーネントのグローバルなデフォルト設定は同じディレクトリの `default.js` に配置します。`webc dl` は編集可能なソースコードを保持し、その依存関係を収集します。`webc pub` はエントリポイントを `コンポーネント名.default.js` として公開し、`./_.js` や他のコンポーネントへの相対インポートを同時に書き換えます。

### ファイルと型ユーティリティ

`@webc.site/compile/fs.js` からインポート：

- `posNorm(path_str)`：POSIX のスラッシュ付きパスに正規化し、空文字列の場合 `'.'` を返します。
- `realDir(path_str)`：シンボリックリンクを解決した後の実際のディレクトリパスを正規化し、パスが存在しない場合は解決後の絶対パスを返します。
- `isDir(path_str)`：パスが存在しディレクトリかどうかを判定します。
- `isPathIn(parent, child)`：`child` が `parent` 内にあるか、`parent` と同じかを判定します。
- `dirClean(dir)`：ディレクトリを再帰的に削除した後、空のディレクトリを再作成します。
- `fileCopy(src, dst)`：対象の親ディレクトリを作成してファイルをコピーします。
- `sha(input, len = 12, enc = 'base64url')`：切り詰め SHA-256 ダイジェストを計算します。
- `csvSplit(li = [])`：カンマ区切りのパラメータリストを分割し、重複と空要素を除去します。
- `pkgVerRead(dir, fallback = '0.1.0')`：対象ディレクトリの `package.json` のバージョン番号を読み取ります。

`@webc.site/compile/escape.js` から `attrEsc(val)`、`htmlEsc(val)`、`xmlEsc(val)` をインポートし、それぞれ属性値、HTML テキスト、XML テキストのエスケープに使用します。3 つとも `&`、`<`、`>`、`"` をエスケープし、後者 2 つはシングルクォートをそれぞれ `&#39;` と `&apos;` にエスケープします。

`@webc.site/compile/type.js` から、型判定関数 `isStr(val)`、`isArr(val)`、`isBuf(val)`、`isObj(val)` をインポートします。これらはコンストラクタに基づいて基本型を判定し、`typeof` やクロスレルムチェックは使用しません。

### スキャンと AST ツール

`@webc.site/compile/scan.js` から以下をインポートします：

- `dirSubList(dir)`：ディレクトリ配下のサブディレクトリ名を名前でソートし、ドットで始まる項目を無視してリストを返します。
- `walkFiles(dir, skip_name = '')`：ディレクトリ配下の全ファイルパスを再帰的に返し、指定した名称のトップレベル項目をスキップできます。
- `compScan(ui_root)`：`_.js` または `_.styl` を含むコンポーネントディレクトリをスキャンし、`{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }` のリストを返します。
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`：コンポーネントと追加ディレクトリ内の言語コードを統合し、ソートして重複を除去したリストを返します。`comp_li` には既存の `compScan` の結果を渡して再利用できます。

`@webc.site/compile/ast.js` からインポート：

- `jsParse(code, file_path = 'input.js', range = false)`：oxc で ESM を解析し、プログラムの AST を返します。構文エラーが発生した場合、`[ERR_MACRO_ARG, file_path, message]` をスローします。
- `astVisit(program, handlers)`：oxc の `Visitor` で AST を走査します。`handlers` はノードタイプをキーとします。

### compileNt

`@webc.site/compile/nt.js` から `compileNt` と `checkNt` をインポートします。ディレクトリリストを最初のパラメータに渡します。呼び出しごとに独立して設定を読み込むため、並列コンパイルが可能です。

`await compileNt(dir_li, options)`：指定ディレクトリ配下の `i18n/<言語>/_.nt` の語彙をスキャンし、[@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) と [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) を用いて言語パックにコンパイルします：

- `options` は省略できます。`cwd` のデフォルトは現在の作業ディレクトリ、`from_lang` のデフォルトは `zh`、`mode` のデフォルトは `prod`、`suffix` のデフォルトは `.js` です。
- `accept(dir)` はディレクトリに入る前にスキャンするかどうかを決定します。`dict_map` を渡すと、ディレクトリごとに解析済み辞書を保持し、同一ビルド内で再利用できます。サイトは最終バイトでリソースに命名し、`suffix: null` を設定すると中間ファイル名のハッシュ計算をスキップします。
- デフォルトではデモをスキップします。`include_demo: true` でデモを含め、`demo_only: true` でデモのみをコンパイルします。デモのみコンパイルする場合はデモ辞書がなくても空のチェックリストと空のリソースリストを返します。その他のモードでソース辞書が見つからない場合はエラーになります。
- ESM モジュールを出力し、必要に応じて HTML エスケープを内蔵します。各 `manifest` エントリにはコンポーネント番号 `id`、キー名から下標へのマッピング `keys`、言語リスト `lang_li` が含まれます。辞書はすべてのソース言語のキーを保持し、ソースファイルの順序で並べられます。
- `dev` はコンポーネントごとにキー名オブジェクトを出力し、ホットアップデート時のエントリ挿入と並べ替えをサポートします。`comp` は独立コンポーネントとオンラインデモ向けに、下標で読み出す配列を出力します。両者のファイルパスは `<comp_key>/<lang>.js` です。
- `prod` は言語ごとにメインコンポーネント配列をまとめ、SHA-256 の先頭 12 桁の base64url をファイル名に使用します。欠落したエントリは自動的にソース言語のフォールバックで補完され、`diag_li` に記録されます
- `{ manifest, asset_li, diag_li }` を返す

### checkNt

`await checkNt(dir_li, cwd, from_lang)`：コンポーネントとデモの辞書を検査します。作業ディレクトリを省略した場合は現在のディレクトリを使用します。ソース言語を省略した場合はすべての言語を検査し、指定した場合はその言語のみを検査します。

- 各言語ディレクトリ内に `_.nt` ファイルを最大1つまでしか存在させず、キー名が識別子規範に適合し値が文字列または文字列配列のみに限定されることを強制し、[bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) の変数スロットの合法性を検証する

### 依存関係のスキャンとチェック

`@webc.site/compile/dep_li.js` からインポート：

- `specScan(code, file_path)` は相対パス、完全なモジュール名、エクスポートの有無、デフォルトエクスポートの有無を返します。静的インポート、再エクスポート、文字列または補間なしテンプレートによる動的インポートを識別します。
- `importScan(code, file_path = 'input.js')`：静的 `import` とリテラル形式の動的 `import()` を解析し、`{ rel_li, pkg_li }` を返す。自動で重複除去し、`node:` と `bun:` の組み込みプロトコルをフィルタ

`@webc.site/compile/source.js` から `depGraph` と `depWalk` をインポートします。

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` はローカルおよび外部コンポーネントのルートディレクトリを列挙します。`alias_root` は `@webc.site/ui/` が指すディレクトリです。シンボリックリンクはプロジェクト内の論理パスを保持します。
- `scan(file)` は各ビルドで同一ファイルを一度だけパースし、参照とエクスポートの情報を保持した上で構文木を解放します。`expand(spec, follow)` は仮想モジュールやフレームワークエイリアスに対応するファイルを補完できます。
- `dependencies(dir, demo = false, entry_li = [])` はディレクトリと追加エントリをスキャンし、コンポーネントディレクトリから中間パスへのマッピングを返します。デフォルトではデモディレクトリをスキップしますが、明示的にインポートされたデモファイルは引き続きチェック対象に含まれます。
- `depWalk` は新しいディレクトリに到達するたびに `check(dir, chain)` を呼び出します。結果は依存関係が先に来る順に並べられます。スキャンは静的インポート、再エクスポート、動的インポート、リソースアドレス、スタイル、テンプレートのインクルードをカバーします。リテラルでない動的インポートは、実行時ロードであることを明示的にマークする必要があります。

### SVG リソースツール

- `@webc.site/compile/svgDataUrl.js` はデフォルトで `svgDataUrl(source)` をエクスポートします。シンプルな SVG の空白や引用符を圧縮し、CSS に直接書き込める `data:image/svg+xml,` URL を返します。テキスト、CDATA、または混合引用符が含まれる場合は、元の構造を保持します。
- `@webc.site/compile/svgShare.js` はデフォルトで `svgShare(css_map, share)` をエクスポートします。`css_map` はリソースキーから CSS テキストへのマッピングです。`share(hash, definition, owner_set)` は、共有 SVG 定義のハッシュ、`--w_<hash>` 変数定義、および所属するリソースキーの集合を受け取ります。単一リソース内で繰り返し使用される定義は自身のスタイルシート内に残し、複数リソースで共有される定義はコールバックに処理を委ねます。関数は `css_map` をインプレースで書き換えます。

### エラーコードと定数

`@webc.site/compile/const.js` からインポート：

- 数値エラーコード：`ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- モード定数：`MODE_DEV`、`MODE_COMP`、`MODE_PROD`
