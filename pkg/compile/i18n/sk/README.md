# @webc.site/compile

Frontendový kompilačný nástrojový balík založený na [oxc-parser](https://www.npmjs.com/package/oxc-parser) a [magic-string](https://www.npmjs.com/package/magic-string).

Splní tri hlavné kompilačné úlohy: prepisuje volania `$i18n` v komponentoch, overuje a balí prekladové položky `.nt` do kompaktných jazykových balíkov a skenuje relatívne aj závislosti na balíkoch tretích strán vo zdrojovom kóde.

## Použitie

Ukážka pochádza zo súboru [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

// Prevádza spätné volania `$i18n` na prístup pomocou indexu v produkcii a generuje source mapu
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Extrahuje relatívne cesty modulov a názvy balíkov npm tretích strán zo zdrojového kódu
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Overuje a samostatne vytvára jazykové balíky vo formátoch Web ESM a Lynx JSON
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Ahoj, $[name]\n'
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

## Rozhranie

### i18nTransform

Exportované z predvoleného vstupného bodu `@webc.site/compile`, podpis `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Nahrádza importy a volania `$i18n` z `@webc.site/i18n` za `i18nReg` (produkčný režim) alebo `i18nDev` (vývojový režim)
- Overuje, že spätné volanie musí byť šípková funkcia a všetky jej formálne parametre musia byť čisté identifikátory; bezpečne prepisuje referencie na parametre, ktoré nie sú tienené, v rámci reťazca oblastí platnosti (podporuje skrátené vlastnosti objektov, napr. `{ hello }` -> `{ hello: _l[0] }`)
- Vracia `{ code, map, changed }`; ak sa nepoužíva `$i18n`, vracia pôvodný obsah s `changed: false`

### Konverzia a balenie samostatných komponentov

Rovnako exportované z predvoleného vstupného bodu `@webc.site/compile`:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: Prepisuje `$i18n(...)` na samostatné volanie v čase spustenia ESM `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: Prepisuje `cssLoad` a relatívne importy `../` z výsledku prvého kroku tak, aby zodpovedali štruktúre koreňa publikácie; vkladá komprimované CSS a odkazy `./svg/<hash>.js` bez duplikátov a presmerúva `./i18n/<comp>/`

### Nástroje na prácu s cestami k súborom

Importované z `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: Jednotne konvertuje cestu na formát POSIX s lomkami smerom dopredu
- `realDir(path_str)`: Normalizuje a vyhodnotí skutočnú cestu k adresáru po rozbalení symbolických odkazov
- `isDir(path_str)`: Zisťuje, či daná cesta existuje a je adresárom

### compileNt

Importované z `@webc.site/compile/nt.js`; skenuje položky `i18n/<jazyk>/_.nt` v zadanom adresári a kompiluje ich pomocou [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) a [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) do jazykových balíkov:

- Prijíma konfiguráciu `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }`
- Podporuje `target: 'web'` (výstupom je modul ESM s predvolene exportovaným poľom a šípkovými funkciami, pričom podľa potreby sa integruje minimálne HTML escapovanie) a `target: 'lynx'` (výstupom je pole kompaktných JSON fragmentov)
- Vo vývojovom režime vytvára pre každý komponent samostatný balík podľa vzoru `<comp_key>/<lang>.js`; v produkčnom režime zhŕňa všetky komponenty podľa jazyka a používa prvých 12 znakov SHA-256 v base64url ako názov súboru, chýbajúce položky sa automaticky dopĺňajú výchozou hodnotou zo zdrojového jazyka a zaznamenávajú sa do `diag_li`
- Vracia `{ manifest, asset_li, diag_li }`

### checkNt

Importované z `@webc.site/compile/nt.js`; vykonáva predbežnú kontrolu statickej štruktúry a syntaxe:

- Prijíma konfiguráciu `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Vyžaduje, aby v adresári každého jazyka existoval najviac jeden súbor `_.nt`, aby názvy kľúčov spĺňali pravidlá pre identifikátory a aby hodnoty boli iba reťazce alebo polia reťazcov; zároveň overuje platnosť premenných slotov [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### importScan

Importované z `@webc.site/compile/deps.js`; `importScan(code, file_path = 'input.js')` analyzuje statické `import` a doslovné dynamické `import()`:

- Vracia `{ rel_li, pkg_li }`, automaticky odstraňuje duplikáty a filtruje zabudované protokoly `node:` a `bun:`; slúži na rekurzívne analyzovanie závislostí komponentov a zhromažďovanie názvov balíkov pomocou `webc add`

### Kódy chýb a konštanty

Importované z `@webc.site/compile/const.js`:

- Číselné kódy chýb: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Konštanty režimu a cieľa: `MODE_DEV`, `MODE_PROD`, `TARGET_WEB`, `TARGET_LYNX`, `IDENT_RE`
