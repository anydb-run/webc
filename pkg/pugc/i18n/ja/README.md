# Pug の同型コンパイルとインクリメンタルな DOM 更新

Pug テンプレートをサーバーサイドの HTML 描画関数とブラウザサイドのきめ細かな DOM 更新モジュールにコンパイルします。ブラウザ向けの出力には Pug パーサーが含まれず、軽量ランタイムのみに依存します。

## 使用方法

デモは [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js) から引用：

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// 同じ Pug テンプレートからサーバーサイド HTML とブラウザのインクリメンタル更新モジュールを同時に生成
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['コンポーネント', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## インターフェース

### ssrCompile

`@webc.site/pugc/ssr.js` から `ssrCompile` と `ssrCompileFile` をインポートします。

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` は Pug ソースをコンパイルし、`(...args) => html` 形式の描画関数を返します。`filename` は相対 `include` の解析に使用し、`basedir` は包含パスの基準ディレクトリ、`param_li` は描画関数の引数名を指定します。
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` はテンプレートファイルを直接読み込んでコンパイルします。`basedir` が空の場合、テンプレートが置かれているディレクトリが使用されます。
- デフォルト引数は `['p', 's', 'c', 'h']` で、テンプレート内で `- const [...] = p` を使ってページデータを取得できます。動的なテキストと属性は自動的にエスケープされ、`!=` で生の HTML を出力できます。タグ、属性、条件、`each`、`include` をサポートします。
- 生成される関数はランタイムの補助関数のみに依存し、Pug モジュールはロードしません。テンプレートの解析に失敗すると `ERR_PUGC_PARSE` がスローされ、現時点でサポートされていないノードタイプに遭遇すると `ERR_PUGC_UNSUPPORTED` がスローされます。

### domCompile

デフォルトエントリ `@webc.site/pugc` から `domCompile` と `domCompileFile` をインポートします。

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` 独立 ESM モジュールの文字列にコンパイルします。`filename` と `basedir` は `include` の解析に使用され、`rt_spec` は実行時モジュール指定子を指定し、`param_sig` はモジュールのデフォルトエクスポート関数のパラメータシグネチャを指定します。
- モジュールのデフォルトエクスポートは `(p, s, c, h) => [frag, node_li, patch, unmount]` です。`frag` はページに直接挿入可能なドキュメントフラグメント、`node_li` は静的なスケルトンノード、`patch(...args)` はテキスト、属性、条件、リストをインプレースで更新し、`unmount()` は子ノードをクリーンアップします。
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` テンプレートファイルを読み込んでコンパイルします。`basedir` が空の場合、テンプレートが存在するディレクトリが使用されます。
- リストはコンパイル後、キーによってノードを再利用します。仮想 DOM は使用せず、実行時には補助関数のみをインポートします。

### pugAstParse と pugFileParse

`@webc.site/pugc/parse.js` から `pugAstParse`、`pugFileParse` をインポートします。

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` ソースコードの文字列を解析し、`pug-load` を介して `include` を展開します。フラット化された Pug AST を返し、解析に失敗した場合は `[ERR_PUGC_PARSE, filename, message]` をスローします。
- `pugFileParse(file_path, basedir = '')` テンプレートファイルを読み込んで解析します。`basedir` が空の場合、`pug-load` によってテンプレートが存在するディレクトリが使用されます。

### 属性と条件の補助

`@webc.site/pugc/attr.js` から以下をインポートします：

- `htmlEsc(val)`：HTML テキストと属性値をエスケープします。
- `attrHtml(name, val)`：単一の HTML 属性フラグメントを生成します。`null`、`undefined`、`false` は空文字列を返し、`true` は属性名のみを出力し、その他の値はエスケープ後に二重引用符で囲んで書き込みます。
- `attrParts(attr_li = [], strip_key = false)`：`{ name, val }` の属性リストを静的フラグメントと動的表現式に分割し、`[parts, dynamic_class_li]` を返します。属性の順序は保持されます。`strip_key` が true の場合、`key` 属性はスキップされます。

`@webc.site/pugc/analyze.js` から `condChain(node)` をインポートします：ネストされた Pug の条件ノードを `[[test, block], ...]` に展開し、最後の `else` ブランチは空文字列をテスト式として使用します。

### 実行時と定数

- `@webc.site/pugc/rt.js` は、コンパイル成果物で使用される `$tpl`、`$f`、`$n`、`$t`、`$a`、`$cls`、`$c`、`$h`、`$if`、`$each`、`$rmBlock` を提供します。
- `$tpl(html)` はフラグメントのクローン関数を返し、呼び出し後に `[frag, node_li]` を返します。`$f(node)` と `$n(node)` はそれぞれ最初の子どもノードと次の兄弟ノードを読み取ります。`$t(node, val)` はテキストを更新し、`$a(el, key, val)` は属性を更新し、`$cls(...parts)` はクラス名を結合し、`$c(el, val)` は `className` を設定し、`$h(el, html)` は信頼された HTML を設定します。
- `$if(anchor, branch_li)` は `[update, unmount]` を返し、`update(index, arg_li)` は元の位置で条件分岐を切り替えて再利用します。`branch_li` の各項目はレンダリングインスタンスを返す関数です。`$each(anchor, itemMake, keyFn)` は `[update, unmount]` を返し、`update(list, outer_li)` はキーに基づいてリスト項目を再利用します。`keyFn(item, index)` が省略された場合はインデックスを使用します。`$rmBlock(node_li, un_li)` はクリーンアップ関数を順次実行し、ノードリストを削除します。
- `@webc.site/pugc/const.js` は `ERR_PUGC_UNSUPPORTED`（50）、`ERR_PUGC_PARSE`（51）、`DEFAULT_RT_SPEC`、`VOID_TAG_SET` をエクスポートします。
- コンパイル命令コード `OP_TEXT`（1）、`OP_ATTR`（2）、`OP_CLS`（3）、`OP_RAW`（4）、`OP_IF`（5）、`OP_EACH`（6）は、`analyze.js` と `dom.js` の間で中間表現を渡すために使用されます。
