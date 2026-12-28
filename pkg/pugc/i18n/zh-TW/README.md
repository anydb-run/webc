# Pug 同構編譯與增量 DOM 更新

將 Pug 範本編譯為伺服器端 HTML 渲染函數與瀏覽器端精細粒度 DOM 更新模組。瀏覽器端輸出不含 Pug 解析器，僅依賴輕量執行時環境。

## 使用方式

範例來自 [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js)：

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// 同一份 Pug 範本同時產生伺服器端 HTML 與瀏覽器增量更新模組
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['組件', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## 介面

### ssrCompile

從 `@webc.site/pugc/ssr.js` 匯入 `ssrCompile`、`ssrCompileFile`。

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` 編譯 Pug 原始碼，回傳 `(...args) => html` 渲染函數。`filename` 用於解析相對 `include`，`basedir` 為包含路徑的基準目錄，`param_li` 指定渲染函數的參數名稱。
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` 直接讀取範本檔案進行編譯；當 `basedir` 為空時，使用範本所在的目錄。
- 預設參數為 `['p', 's', 'c', 'h']`，可在範本中用 `- const [...] = p` 擷取頁面資料。動態文字與屬性會自動轉義，`!=` 則輸出原始 HTML。支援標籤、屬性、條件、`each` 與 `include`。
- 所產生函數僅依賴執行時的輔助函數，不會載入 Pug 模組。範本解析失敗時拋出 `ERR_PUGC_PARSE`；遇到目前不支援的節點類型時，則拋出 `ERR_PUGC_UNSUPPORTED`。

### domCompile

從預設入口 `@webc.site/pugc` 匯入 `domCompile`、`domCompileFile`。

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` 編譯為獨立的 ESM 模組字串。`filename` 與 `basedir` 用於解析 `include`，`rt_spec` 指定執行時模組的說明符，`param_sig` 則指定模組預設匯出函數的參數簽名。
- 模組預設匯出 `(p, s, c, h) => [frag, node_li, patch, unmount]`。`frag` 為可直接插入頁面的文件片段，`node_li` 為靜態骨架節點，`patch(...args)` 在原地更新文字、屬性、條件與清單，`unmount()` 則清理子節點。
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` 讀取範本檔案進行編譯；當 `basedir` 為空時，使用範本所在的目錄。
- 清單編譯後會根據鍵值重用以節點；沒有虛擬 DOM，執行時僅匯入輔助函數。

### pugAstParse 與 pugFileParse

從 `@webc.site/pugc/parse.js` 匯入 `pugAstParse`、`pugFileParse`。

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` 解析原始碼字串，並透過 `pug-load` 展開 `include`，回傳扁平化後的 Pug AST；解析失敗時拋出 `[ERR_PUGC_PARSE, filename, message]`。
- `pugFileParse(file_path, basedir = '')` 讀取並解析範本檔案；當 `basedir` 為空時，由 `pug-load` 使用範本所在的目錄。

### 屬性與條件輔助

從 `@webc.site/pugc/attr.js` 匯入：

- `htmlEsc(val)`：HTML 文字與屬性值轉義。
- `attrHtml(name, val)`：產生單個 HTML 屬性片段。`null`、`undefined` 與 `false` 回傳空字串，`true` 僅輸出屬性名稱，其他值則轉義後放入雙引號中。
- `attrParts(attr_li = [], strip_key = false)`：將 `{ name, val }` 屬性清單拆分為靜態片段與動態表達式，回傳 `[parts, dynamic_class_li]`，並維持屬性順序。`strip_key` 會跳過 `key` 屬性。

從 `@webc.site/pugc/analyze.js` 匯入 `condChain(node)`：將嵌套的 Pug 條件節點展開為 `[[test, block], ...]`，最後的 `else` 分支會使用空字串作為測試表達式。

### 執行時環境與常數

- `@webc.site/pugc/rt.js` 提供編譯產物所使用的 `$tpl`、`$f`、`$n`、`$t`、`$a`、`$cls`、`$c`、`$h`、`$if`、`$each` 與 `$rmBlock`。
- `$tpl(html)` 回傳片段複製函數，呼叫後回傳 `[frag, node_li]`。`$f(node)` 與 `$n(node)` 分別擷取第一個子節點與下一個兄弟節點。`$t(node, val)` 更新文字，`$a(el, key, val)` 更新屬性，`$cls(...parts)` 合併類別名稱，`$c(el, val)` 設定 `className`，`$h(el, html)` 設定受信任的 HTML。
- `$if(anchor, branch_li)` 回傳 `[update, unmount]`，`update(index, arg_li)` 在原位置切換並複用條件分支，`branch_li` 的每個項目皆為回傳渲染實例的函式。`$each(anchor, itemMake, keyFn)` 回傳 `[update, unmount]`，`update(list, outer_li)` 依鍵複用清單項目，省略 `keyFn(item, index)` 時改用索引。`$rmBlock(node_li, un_li)` 依序執行清理函式並移除節點清單。
- `@webc.site/pugc/const.js` 匯出 `ERR_PUGC_UNSUPPORTED`（50）、`ERR_PUGC_PARSE`（51）、`DEFAULT_RT_SPEC` 與 `VOID_TAG_SET`。
- 編譯指令碼 `OP_TEXT`（1）、`OP_ATTR`（2）、`OP_CLS`（3）、`OP_RAW`（4）、`OP_IF`（5）與 `OP_EACH`（6）用於在 `analyze.js` 與 `dom.js` 之間傳遞中間表示。
