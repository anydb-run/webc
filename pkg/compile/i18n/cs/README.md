# @webc.site/compile

Nástrojová knihovna pro front-end v době kompilace, založená na [oxc-parser](https://www.npmjs.com/package/oxc-parser) a [magic-string](https://www.npmjs.com/package/magic-string).

Plní tři klíčové kompilační úlohy: přepis volání `$i18n` uvnitř komponent, validaci a balení překladových položek `.nt` do kompaktních jazykových balíčků, skenování relativních i závislostí na balících třetích stran ve zdrojovém kódu.

## Použití

Ukázka ze souboru [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

// Převádí zpětné funkce `$i18n` na přístup přes index pole v produkčním režimu a generuje source mapu
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Extrahuje relativní cesty modulů a názvy balíků npm třetích stran ze zdrojového kódu
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Validuje a samostatně sestavuje jazykové balíčky ve formátech Web ESM a Lynx JSON
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Dobrý den, $[name]\n'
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

## Rozhraní

### i18nTransform

Exportováno z výchozího vstupního bodu `@webc.site/compile`, podpis `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Nahrazuje importy a volání `$i18n` z `@webc.site/i18n` za `i18nReg` (produkční režim) nebo `i18nDev` (vývojový režim)
- Validuje, že zpětná funkce musí být šipková funkce a všechny formální parametry musí být čistými identifikátory; v řetězci platnosti bezpečně přepisuje reference na parametry, které nejsou zastíněny (podporuje zkrácený zápis vlastností objektů, např. `{ hello }` -> `{ hello: _l[0] }`)
- Vrací `{ code, map, changed }`; při nepřítomnosti `$i18n` vrací beze změn s `changed: false`

### Transformace a balení samostatných komponent

Též exportováno z výchozího vstupního bodu `@webc.site/compile`:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: přepisuje `$i18n(...)` na samostatné volání ESM v čase běhu `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: přepisuje `cssLoad` a relativní importy `../` z výstupu prvního kroku na strukturu kořenového adresáře pro publikaci, vkládá minifikované CSS a deduplikované odkazy `./svg/<hash>.js` a přesměrovává `./i18n/<comp>/`

### Nástroje pro cesty souborů

Importováno z `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: normalizuje na cesty s POSIX předními lomítky
- `realDir(path_str)`: normalizuje a rozlučuje skutečnou cestu k adresáři po řešení symbolických odkazů
- `isDir(path_str)`: určuje, zda cesta existuje a jedná se o adresář

### compileNt

Importováno z `@webc.site/compile/nt.js`; skenuje položky `i18n/<jazyk>/_.nt` v zadaném adresáři a kompiluje je pomocí [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) a [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) do jazykových balíčků:

- Přijímá konfiguraci `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }`
- Podporuje `target: 'web'` (výstup: modul ESM s výchozím exportem pole a šipkových funkcí, s volitelným vestavěným minimálním HTML escapem) a `target: 'lynx'` (výstup: pole kompaktních JSON fragmentů)
- Ve vývojovém režimu vystupuje jednotlivý balíček komponenty podle vzoru `<comp_key>/<lang>.js`; v produkčním režimu sloučí všechny komponenty podle jazyka a jako název souboru použije prvních 12 znaků SHA-256 v base64url. Chybějící položky automaticky doplní hodnotou ze zdrojového jazyka (fallback) a zaznamená je do `diag_li`
- Vrací `{ manifest, asset_li, diag_li }`

### checkNt

Importováno z `@webc.site/compile/nt.js`; provádí předkontrolu statické struktury a syntaxe:

- Přijímá konfiguraci `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Vynucuje, aby v adresáři každého jazyka existoval nejvýše jeden soubor `_.nt`, aby názvy klíčů odpovídaly pravidlům identifikátorů a aby hodnoty byly pouze řetězci nebo poli řetězců; dále validuje platnost proměnných slotů [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### importScan

Importováno z `@webc.site/compile/deps.js`; `importScan(code, file_path = 'input.js')` analyzuje statická `import` a literální dynamická `import()`:

- Vrací `{ rel_li, pkg_li }`, automaticky odstraňuje duplikáty a filtruje vestavěné protokoly `node:` a `bun:`; slouží k rekurzivnímu rozlučování závislostí komponent a sběru názvů balíků v `webc add`

### Kódy chyb a konstanty

Importováno z `@webc.site/compile/const.js`:

- Číselné kódy chyb: `ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- Konstanty režimů a cílů: `MODE_DEV`、`MODE_PROD`、`TARGET_WEB`、`TARGET_LYNX`、`IDENT_RE`
