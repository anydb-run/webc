# @webc.site/i18n

跨 Web 與 [Lynx](https://lynxjs.org/) 的輕量多語言運行時狀態管理與按需載入器。

透過 `globalThis[Symbol.for('webc:i18n')]` 共享即時狀態匯流排，確保多個線上匯入元件或混合載入執行個體在目前分頁即時同步語言切換，並可透過 `BroadcastChannel` 同步至同源其他分頁。

## 使用

示範來自 [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js)：

```js
import {
  LANG,
  i18nReg,
  i18nReset,
  langConf,
  langSet,
  onLang
} from '@webc.site/i18n'

const PACKS = {
    zh: [['歡迎使用', ['你好，', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// 設定支援語言、初始語言及非同步語言包載入器
langConf({
  lang_li: ['zh', 'en'],
  lang: 'zh',
  prod_load: async (code) => PACKS[code]
})

const unWatch = onLang((code) => console.log('lang:', code)),
  unComp = i18nReg(0, ([title, greet]) => {
    console.log(LANG, '->', title, '|', greet('WebC'))
  })

await tick()
// 切換語言後自動拉取目標語言包並重新執行已啟用的元件回調
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## 介面

### 狀態變數

- `LANG`：唯讀匯出目前生效語言代碼
- `LANG_LI`：唯讀匯出設定中的全部可用語言清單

### langConf

`langConf(opts)` 初始化或更新運行時設定，接受具名設定物件：

- `lang_li`：可用語言代碼陣列
- `lang`：強制指定的初始語言；省略時依序讀取 `localStorage.L`、`lang_li[0]` 或回退至 `'zh'`
- `from_lang`：回退源語言代碼
- `lang_map`：語言代碼到生產語言包位址的對應物件
- `base`：生產包相對路徑前綴，預設為 `'/'`
- `dev_base`：開發態按元件拉取路徑前綴，預設為 `'/_i18n/'`
- `prod_load` / `dev_load`：自訂非同步載入器，適合跨執行緒橋接或記憶體測試

### langSet

`langSet(code)` 切換目前語言，更新本機儲存並透過 `BroadcastChannel('webc:lang')` 同步至同源其他分頁，隨後通知全部訂閱者。

### onLang

`onLang(fn)` 註冊全域語言變化回調；若 `LANG` 已初始化會立即執行一次，並返回解除綁定函數。

### $i18n

編譯期佔位標記函數。未經 [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) 改寫而在執行期直接呼叫時會擲出例外。

### 編譯產物執行期介面

下列函數由編譯外掛或獨立元件打包器自動產生呼叫：

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`：面向獨立匯出與線上 URL 元件的自包含按需載入綁定；未明確呼叫 `langConf` 時依序從 `localStorage.L`、`navigator.language` 與 `from_lang` 匹配初始語言，依 `new URL(base_rel + lang + '.js', meta_url)` 載入並快取語言包
- `i18nReg(comp_id, apply)`：生產整包模式綁定元件 ID，拉取整包後以 `bundle_li[comp_id]` 呼叫 `apply`，附請求序號防併發亂序覆蓋
- `i18nDev(comp_key, apply)`：開發模式按 `comp_key` 拉取單元件詞條，並註冊版本號刷新掛鈎
- `i18nDevDrop(comp_key)`：開發模式下自增元件版本號、清除該元件快取並立即重新拉取目前詞條
- `devUrl(comp_key, code)`：計算帶 `?v=` 快取破除參數的開發包請求 URL
- `i18nApply(code, bundle_li)`：由 Lynx 主執行緒接收後端傳來的資料後注入生產快取並套用語言
- `i18nReset()`：重設執行期快取、關閉 `BroadcastChannel` 並清空訂閱與設定狀態，供單元測試隔離使用

### tplBind

從 `@webc.site/i18n/tpl.js` 匯入：

- `tplBind(entry_li)`：將 Lynx 緊湊片段陣列（普通整數表示原始參數插值下標，單元素陣列 `[idx]` 表示 HTML 逸出插值）綁定為可呼叫字串或閉包函數。
