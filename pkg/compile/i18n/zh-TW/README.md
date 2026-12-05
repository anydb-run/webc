# @webc.site/compile

一個基於 [oxc-parser](https://www.npmjs.com/package/oxc-parser) 與 [magic-string](https://www.npmjs.com/package/magic-string) 的前端編譯期工具庫。

完成三項核心編譯任務：重寫組件內的 `$i18n` 呼叫、驗證並打包 `.nt` 翻譯詞條為緊湊語言包、掃描原始碼的相對及第三方套件依賴。

## 使用

範例來自 [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js)：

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

// 將 $i18n 回調函數轉換為生產環境下的陣列索引存取，並產生 source map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// 擷取原始碼的相對模組路徑與第三方 npm 套件名稱
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// 驗證並分別建置 Web ESM 與 Lynx JSON 語言包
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

## 介面

### i18nTransform

從 `@webc.site/compile` 預設入口匯出，簽名為 `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`：

- 將來自 `@webc.site/i18n` 的 `$i18n` 匯入與呼叫替換為 `i18nReg`（生產模式）或 `i18nDev`（開發模式）
- 驗證回調必須為箭頭函數，且形參均為純識別符；在作用域鏈內安全改寫未被遮蔽的參數引用（支援物件簡寫屬性展開，例如 `{ hello }` -> `{ hello: _l[0] }`）
- 回傳 `{ code, map, changed }`；若未涉及 `$i18n`，則原樣回傳 `changed: false`

### 獨立組件打包轉換

同樣從 `@webc.site/compile` 預設入口匯出：

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`：將 `$i18n(...)` 重寫為獨立 ESM 執行時呼叫 `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`：將第一步產物中的 `cssLoad` 與 `../` 相對匯入改寫為發布根目錄結構，注入壓縮 CSS 與去重 `./svg/<hash>.js` 引用，並重新導向 `./i18n/<comp>/`

### 檔案路徑工具

從 `@webc.site/compile/fs.js` 匯入：

- `posNorm(path_str)`：統一轉換為 POSIX 正向斜槓路徑
- `realDir(path_str)`：規範化解析符號連結後的真實目錄路徑
- `isDir(path_str)`：判斷路徑是否存在且為目錄

### compileNt

從 `@webc.site/compile/nt.js` 匯入，掃描指定目錄下的 `i18n/<語言>/_.nt` 詞條，並透過 [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) 與 [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) 編譯為語言包：

- 接受設定 `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }`
- 支援 `target: 'web'`（輸出預設匯出 ESM 陣列與箭頭函數模組，並按需內置極簡 HTML 轉義）與 `target: 'lynx'`（輸出緊湊 JSON 片段陣列）
- 開發環境下以 `<comp_key>/<lang>.js` 格式輸出單一組件包；生產環境下則按語言匯總所有組件，並使用 SHA-256 前 12 位的 base64url 作為檔案名稱。缺失的詞條會自動使用源語言回退填補，並記錄至 `diag_li`
- 回傳 `{ manifest, asset_li, diag_li }`

### checkNt

從 `@webc.site/compile/nt.js` 匯入，執行靜態結構與語法預檢：

- 接受設定 `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- 強制每種語言目錄內最多只能存在單一 `_.nt` 檔案、鍵名符合識別符規範且值僅限字串或字串陣列，並驗證 [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) 變數槽位的合法性

### importScan

從 `@webc.site/compile/deps.js` 匯入，`importScan(code, file_path = 'input.js')` 會解析靜態 `import` 與字面量動態 `import()`：

- 回傳 `{ rel_li, pkg_li }`，自動去重並過濾 `node:` 與 `bun:` 內置協定，供 `webc add` 遞歸解析組件依賴與收集套件名稱

### 錯誤碼與常量

從 `@webc.site/compile/const.js` 匯入：

- 數值錯誤碼：`ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- 模式與目標常量：`MODE_DEV`、`MODE_PROD`、`TARGET_WEB`、`TARGET_LYNX`、`IDENT_RE`
