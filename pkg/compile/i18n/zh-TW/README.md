# @webc.site/compile

使用 OXC 解析 JS，使用 eslint-scope 識別導入綁定，使用 MagicString 改寫原始碼並產生原始碼對應表。

完成三項核心編譯任務：重寫組件內的 `$i18n` 呼叫、驗證並打包 `.nt` 翻譯詞條為緊湊語言包、掃描原始碼的相對及第三方套件依賴。

## 使用

範例來自 [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js)：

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
  ['zh', '你好，'],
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

## 介面

### i18nFile

從 `@webc.site/compile` 導入。編譯器會識別從 `$i18n/_.js` 相對導入的 `$i18n`，並支援導入別名。內層函數中同名的參數或局部變數會維持原樣。宏只能直接呼叫，且只接受一個箭頭函數。將宏指派給其他變數、傳入多個實參或使用解構參數會觸發 `ERR_MACRO_ARG`。參數名稱必須出現在源詞典中。

- `i18nFile(code, file_path, root, from_lang, options)` 的 `code` 是模組原始碼，`file_path` 是模組絕對路徑，`root` 是元件根目錄，`from_lang` 是源語言。`options` 包含 `mode`、`manifest` 與 `demo_manifest`，`mode` 可以是 `dev`、`prod` 或 `comp`，後兩者是 `compileNt` 產生的清單。若沒有導入宏，則回傳 `undefined`，由呼叫方保留原文。命中宏後會回傳 `{ code, map }`；獨立元件模式 `comp` 不會產生原始碼對應表，因此 `map` 為 `null`。
- 編譯器會從目前模組向上搜尋源詞典，搜尋範圍直到 `demo/` 或專案根目錄為止。元件入口點和子目錄中的輔助模組也遵循相同的規則。
- 開發模式 `dev` 會直接使用源詞典驗證鍵名，並根據鍵名進行解構，同時自動從 `$i18n/dev.js` 導入 `i18nDev`。熱更新可以調整詞條的順序。`devLangCode` 只會編譯所請求的元件和語言。
- 生產回調依源詞典的數字下標解構。若 `copy` 的下標為 0、`failed` 為 2，回調 `(failed, copy) => …` 編譯為 `({2:failed,0:copy}) => …`。
- 生產模式 `prod` 依據 `manifest` 產生 `i18nReg`，依據 `demo_manifest` 為線上示範產生 `i18nDemo`。獨立元件模式 `comp` 使用 `i18nComp(import.meta.url, …)` 定位元件本身的語系包。

從 `@webc.site/compile/intl/compile.js` 匯入的語言編譯輔助函數：

- `devLangCode(comp_dir, from_lang, lang)`：讀取元件源詞典與指定語言詞條，回傳開發模式語系包模組代碼。目標語言缺失時使用源語言回退。
- `compRead(dir, from_lang)`：讀取元件全部語言，回傳 `{ keys, lang_li, fb_li, lang_map }`，無源詞典時回傳 `undefined`。`keys` 是鍵名到數字下標的對應，`lang_map` 是語言到詞典物件的對應。

### 獨立元件發布

`webc dl` 直接讀取各元件本身的詞典，重用 `compAssets` 產生語系包，避免遞迴掃描與混入子目錄詞條。

從 `@webc.site/compile/pub.js` 匯入 `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])`。`code` 是待發布模組原始碼，`comp` 是元件名稱，省略時依共用區塊處理，`min_css` 是內嵌至 `cssLoad` 呼叫的樣式文字，`svg_hash_li` 是需要在模組頭部匯入的共用 SVG 雜湊清單。函數回傳改寫後的原始碼字串，會將下載版的相對路徑改寫為 CDN 路徑，注入 CSS 與共用 SVG，並將匯入的 `i18nComp` 呼叫指向 `./i18n/<comp>/`。

組件的全域預設設定放在同目錄的 `default.js`。`webc dl` 會保留可編輯的原始碼並收集其依賴；`webc pub` 則將入口發布為 `組件名.default.js`，並同步重寫對 `./_.js` 與其他組件的相對導入。

### 檔案與類型工具

從 `@webc.site/compile/fs.js` 匯入：

- `posNorm(path_str)`：統一轉換為 POSIX 正斜線路徑，空字串回傳 `'.'`。
- `realDir(path_str)`：正規化解析符號連結後的真實目錄路徑，路徑不存在時回傳解析後的絕對路徑。
- `isDir(path_str)`：判斷路徑是否存在且為目錄。
- `isPathIn(parent, child)`：判斷 `child` 是否位於 `parent` 內或與 `parent` 相同。
- `dirClean(dir)`：遞迴刪除目錄後重新建立空目錄。
- `fileCopy(src, dst)`：建立目標父目錄並複製檔案。
- `sha(input, len = 12, enc = 'base64url')`：計算截斷 SHA-256 摘要。
- `csvSplit(li = [])`：拆分逗號分隔並去重去空的參數清單。
- `pkgVerRead(dir, fallback = '0.1.0')`：讀取目標目錄下 `package.json` 版本號。

從 `@webc.site/compile/escape.js` 匯入 `attrEsc(val)`、`htmlEsc(val)` 和 `xmlEsc(val)`，分別用於屬性值、HTML 文字與 XML 文字轉義。三者皆轉義 `&`、`<`、`>` 與 `"`，後兩者分別將單引號轉義為 `&#39;` 和 `&apos;`。

從 `@webc.site/compile/type.js` 匯入型別判斷函數 `isStr(val)`、`isArr(val)`、`isBuf(val)` 和 `isObj(val)`。它們依構造函數判斷基礎型別，不使用 `typeof` 或跨 realm 檢查。

### 掃描與 AST 工具

從 `@webc.site/compile/scan.js`

- `dirSubList(dir)`：返回目錄下依名稱排序、忽略以點號開頭項目的子目錄名稱列表。
- `walkFiles(dir, skip_name = '')`：遞迴返回目錄下全部檔案路徑，可跳過指定名稱的頂層項目。
- `compScan(ui_root)`：掃描包含 `_.js` 或 `_.styl` 的元件目錄，回傳 `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }` 清單。
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`：合併元件與額外目錄中的語言代碼，回傳排序去重後的清單。`comp_li` 可傳入已有的 `compScan` 結果以重複使用。

從 `@webc.site/compile/ast.js` 匯入：

- `jsParse(code, file_path = 'input.js', range = false)`：使用 oxc 解析 ESM，回傳程式 AST；語法錯誤時拋出 `[ERR_MACRO_ARG, file_path, message]`。
- `astVisit(program, handlers)`：以 oxc `Visitor` 遍歷 AST，`handlers` 以節點類型為鍵。

### compileNt

從 `@webc.site/compile/nt.js` 匯入 `compileNt` 和 `checkNt`。目錄清單放在第一個參數。每次呼叫會獨立讀取設定，可以並行編譯。

`await compileNt(dir_li, options)` 掃描指定目錄下的 `i18n/<語言>/_.nt` 詞條，並透過 [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) 與 [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) 編譯為語言套件：

- 可省略 `options`。`cwd` 預設為目前工作目錄，`from_lang` 預設為 `zh`，`mode` 預設為 `prod`，`suffix` 預設為 `.js`。
- `accept(dir)` 在進入目錄之前決定是否掃描。傳入 `dict_map` 可依目錄保留已解析詞典，供同一次構建複用。網站依最終位元組命名資源，設定 `suffix: null` 略過中間檔案名的雜湊計算。
- 預設跳過示範。使用 `include_demo: true` 包含示範，或使用 `demo_only: true` 僅編譯示範。僅編譯示範時允許沒有示範詞典，回傳空清單與空資源清單。其他模式若找不到來源詞典則會報錯。
- 輸出 ESM 模組，並按需要內置 HTML 轉義。每個 `manifest` 項目都包含組件編號 `id`、鍵名到索引的映射 `keys`，以及語言列表 `lang_li`。詞典會保留所有源語言鍵，並依照原始檔案的順序排列。
- `dev` 會以組件為單位輸出鍵名物件，支援熱更新時插入與重排詞條。`comp` 則為獨立組件與線上範例輸出按索引讀取的陣列。兩者使用的檔案路徑皆為 `<comp_key>/<lang>.js`。
- `prod` 會以語言為單位彙總主組件陣列，並使用 SHA-256 的前 12 位 base64url 作為檔案名稱；缺失的詞條會自動使用源語言回退填補，並記錄到 `diag_li`
- 回傳 `{ manifest, asset_li, diag_li }`

### checkNt

`await checkNt(dir_li, cwd, from_lang)` 檢查元件與示範詞典。省略工作目錄時使用目前目錄。省略來源語言時檢查所有語言；指定語言時則只檢查該語言。

- 強制每種語言目錄內最多只能存在單一 `_.nt` 檔案、鍵名符合識別符規範且值僅限字串或字串陣列，並驗證 [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) 變數槽位的合法性

### 依賴掃描與檢查

從 `@webc.site/compile/dep_li.js` 匯入：

- `specScan(code, file_path)` 回傳相對路徑、完整模組名稱、有無匯出與有無預設匯出，識別靜態匯入、重新匯出及使用字串或無插值模板的動態匯入。
- `importScan(code, file_path = 'input.js')`：解析靜態 `import` 與字面量動態 `import()`，回傳 `{ rel_li, pkg_li }`，自動去重並過濾 `node:` 與 `bun:` 內置協定

從 `@webc.site/compile/source.js` 匯入 `depGraph` 與 `depWalk`。

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` 列出本機與外部元件的根目錄。`alias_root` 是 `@webc.site/ui/` 所指向的目錄。軟連結會保留專案內的邏輯路徑。
- `scan(file)` 在每次建置時僅解析同一檔案一次，保留引用與匯出資訊，並釋放語法樹。`expand(spec, follow)` 可補上虛擬模組與框架別名所對應的檔案。
- `dependencies(dir, demo = false, entry_li = [])` 掃描目錄與額外入口點，回傳元件目錄至中間路徑的映射。預設跳過示範目錄，但明確匯入的示範檔案仍會參與檢查。
- `depWalk` 每進入一個新目錄，便呼叫 `check(dir, chain)`。結果依較前依賴的順序排列。掃描涵蓋靜態匯入、再匯出、動態匯入、資源位址、樣式與範本包含。非字面量的動態匯入必須明確標記為執行階段載入。

### SVG 資源工具

- `@webc.site/compile/svgDataUrl.js` 預設匯出 `svgDataUrl(source)`：壓縮簡單 SVG 中的空白與引號，回傳可直接寫入 CSS 的 `data:image/svg+xml,` 位址。若包含文字、CDATA 或混合引號，則保留原始結構。
- `@webc.site/compile/svgShare.js` 預設匯出 `svgShare(css_map, share)`：`css_map` 是資源鍵到 CSS 文字的字映射；`share(hash, definition, owner_set)` 接收共享 SVG 定義的雜湊值、`--w_<hash>` 變數定義，以及所屬資源鍵集合。單一資源重複使用時會保留在自身的樣式表內；多個資源共用的定義則交由回調處理，函數會原地改寫 `css_map`。

### 錯誤碼與常量

從 `@webc.site/compile/const.js` 匯入：

- 數值錯誤碼：`ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- 模式常數：`MODE_DEV`、`MODE_COMP`、`MODE_PROD`
