# @webc.site/compile

[oxc-parser](https://www.npmjs.com/package/oxc-parser) eta [magic-string](https://www.npmjs.com/package/magic-string) oinarritutako aurrealdeko konpilazio-tresnen liburutegia.

Konpilazio-zeregin nagusi hiru egiten ditu: osagaietako `$i18n` deak berridaztea, `.nt` itzulpen-sarrera baliozkotu eta pakete linguistiko trinko gisa paketatzea, eta iturri-kodeko erlatibo zein hirugarrenen mende-dagoen paketeen mendekotasunak eskaneatzea.

## Erabilera

Adibidea [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js) fitxategitik dator:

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

// $i18n deialdi-funtzioa ekoizpeneko arrayko indexen bidezko sarbidera bihurtu, eta sortu source map bat
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Iturri-kodearen moduluen bide erlatiboak eta hirugarren partearen npm paketen izenak atera
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Baliozkatu eta bakoitzean eraiki Web ESM eta Lynx JSON hizkuntza-paketeak
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Kaixo, $[name]\n'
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

## Interfazea

### i18nTransform

`@webc.site/compile`-ren sarrera lehenetsitakoan esportatzen da, sinadura `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- `@webc.site/i18n`-tik datozen `$i18n` inportazioak eta deiak `i18nReg`-ra (erodukzio-modua) edo `i18nDev`-ra (garatze-modua) ordezten du
- Izkutatzailea funtzio-ila izatea egiaztatzen da eta forma-parametro guztiak identifikatzaile garbiak izatea, zerkadura-katean ez-eguztitutako parametro-erreferentziak seguru berridazten (objektu laburbideta-ere ezaugarri-hedapena onartzen, hala nola `{ hello }` -> `{ hello: _l[0] }`)
- `{ code, map, changed }` itzultzen du; `$i18n` ez badago, jatorriz itzultzen du `changed: false`-rekin

### Osagai independienteen pakete-bidatzeko bihurketa

`@webc.site/compile`-ren sarrera lehenetsitakoan esportatzen da, berdin:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: `$i18n(...)` deia ESM runtime deia independenterako berridatzen du: `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: lehen urteko emaitzako `cssLoad` eta `../` inportazio erlatiboak argitalpen-enbarrikako egituran berridaten ditu, CSS mihurua eta erreferentzia deskribatuak `./svg/<hash>.js` sartzen ditu eta `./i18n/<comp>/` birnorreratzen du

### Fitxer-bide tresnak

`@webc.site/compile/fs.js`-tik inportatzen da:

- `posNorm(path_str)`: POSIX ahoikako bide bakarretara normalizatu
- `realDir(path_str)`: sinbolo-loturak ebazteta osteko benetako direktorio-bidea normalizatu
- `isDir(path_str)`: bidea existitzen den eta direktorioa den egiaztatu

### compileNt

`@webc.site/compile/nt.js`-tik inportatzen da; zehaztutako direktorioetan dauden `i18n/<hizkuntza>/_.nt` sarrerak eskaneatuz [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) eta [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) bidez hizkuntza-paketetan konpilatu:

- `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }` konfigurazioa onartzen du
- `target: 'web'` (ESM maten esportazioa, gezi-funtzio modulua eta minimalista HTML iheskatu, behar bezala) eta `target: 'lynx'` (JSON fragmentu trinkoaren arraya) eutsi
- Garapen-ean `<comp_key>/<lang>.js` bidez osagai bakarreko paketa ateratzen da; ekoizpen-ean hizkuntzaren arabera osagai guztiak bateratzen dira eta SHA-256-ren lehen 12 base64url karaktereak fitxaren izen gisa erabiltzen dira; faltako sarrerak iturburu-hizkuntzaren zintzotasunez automatikoki betetzen dira eta `diag_li`-n erregistratzen dira
- `{ manifest, asset_li, diag_li }` itzultzen du

### checkNt

`@webc.site/compile/nt.js`-tik inportatzen da; egitura eta sintaxiaren aurre-egiaztapena exekutatzen du:

- `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }` konfigurazioa onartzen du
- Hizkuntza bakoitzeko direktorioan `_.nt` fitxatura bakarra egotea derrikatzen du, gako-izenek identifikatzaile-norma betetzen dutela eta balioak kate edo kate-arraya besterik ez direla egiaztatuz, eta [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) aldagailu-hutsen legalitatea egiaztatzen du

### importScan

`@webc.site/compile/deps.js`-tik inportatzen da; `importScan(code, file_path = 'input.js')` estatiko `import` eta literal dinamikoko `import()` analizatzen ditu:

- `{ rel_li, pkg_li }` itzultzen du, automatikoki bikoizkeriak ezabatuz eta `node:` eta `bun:` integrazio-protokoloak filtratuz, `webc add` osagai-murritasunak berrizterriz eta paket-izenak bildu

### Akats-kodeak eta konstanteak

`@webc.site/compile/const.js`-tik inportatzen da:

- Zenbetsuak: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Modu eta helburu konstanteak: `MODE_DEV`, `MODE_PROD`, `TARGET_WEB`, `TARGET_LYNX`, `IDENT_RE`
