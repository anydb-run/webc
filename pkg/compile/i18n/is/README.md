# @webc.site/compile

Framanhliðar-verkfærasetur fyrir samsetningartíma, byggð á [oxc-parser](https://www.npmjs.com/package/oxc-parser) og [magic-string](https://www.npmjs.com/package/magic-string).

Útfærir þrír meginverkefni samsetningar: endurskirifar `$i18n`-kall í einingum, sannvar og pakkar `.nt`-þýðingarhlutum í þéttan tungumálapakka, og skannar frumkóða fyrir slóð- og þriðja aðila pakka-háðskapi.

## Notkun

Dæmi úr [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

// Skiptir $i18n afkall-fallum um í raðfærslu í framleiðsluham og myndar source map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Tekur út slóð-einingarslóðir og þriðja aðila npm pakknavnorð úr frumkóða
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Sannvar og byggir Web ESM og Lynx JSON tungumálapakka aðskildum
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Halló, $[name]\n'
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

## Viðmót

### i18nTransform

Útfært frá sjálfgefinu inngangi `@webc.site/compile`, merki `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Skiptir `$i18n`-innleiðslu og kalli frá `@webc.site/i18n` út í `i18nReg` (framleiðsluham) eða `i18nDev` (þróunarham)
- Sannvar að afkall-fall sé örfall og að forritargild séu öll hrein skilgreiningarnöfn; endurskirifar öruggt óskuggaða forritargilda-tilvísanir innan umfengssviðarkeðjar (styður styttri hlutlaga-eiginleikaþenslu eins og `{ hello }` -> `{ hello: _l[0] }`)
- Skilar `{ code, map, changed }`; þegar engin `$i18n` er áferð, skilar óbreyttu með `changed: false`

### Pakkasending fyrir sjálfstæðar einingar

Einnig útfært frá sjálfgefinu inngangi `@webc.site/compile`:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: endurskirifar `$i18n(...)` í sjálfstætt ESM framkvæmdarkall `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: endurskirifar `cssLoad` og `../` slóð-innleiðslur úr fyrsta skrefi í útgáfurot-skipan, setur inn stílað CSS og skiptir `./svg/<hash>.js` tilvísunum sem og endurraðar `./i18n/<comp>/`

### Skráarslóðartól

Innleitt frá `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: samstillir í POSIX fremur-strika slóðir
- `realDir(path_str)`: leysir upp raunverulega efis-hluta eftir tengilslíðanir
- `isDir(path_str)`: athvar hvort slóð sé til staðar og sé efni

### compileNt

Innleitt frá `@webc.site/compile/nt.js`, skannar `i18n/<tungumál>/_.nt` hluta í tilteknum efnum og samsetur þá í tungumálapakka með [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) og [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Til stillingar `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }`
- Styður `target: 'web'` (skilar sjálfgefinu ESM raðfærslu- og örfall-efni, með innbyggðri lágmarks-HTML ógildun eftir þörf) og `target: 'lynx'` (skilar þéttum JSON-stykja-röðum)
- Þróunarhamur skilar einingapakka sem `<comp_key>/<lang>.js`; framleiðsluhampur safnar öllum einingum eftir tungumáli og notar fyrstu 12 stafina af SHA-256 base64url sem skráarnafn; vantar hlutir eru sjálfkrafa uppbornir með frumtungumáls-tilbúningi og skráðir í `diag_li`
- Skilar `{ manifest, asset_li, diag_li }`

### checkNt

Innleitt frá `@webc.site/compile/nt.js`, framkvæmir statískar byggingar- og stefnulíkur-sannvörun:

- Til stillingar `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Þvingar að hámark eitt `_.nt` skrá sé til í hverju tungumál-efni, að lyklarnöfnin séu skilgreiningarnöfn og gildi takmörkuð við strengi eða strengja-röð, og sannvar [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) breytistæðileg

### importScan

Innleitt frá `@webc.site/compile/deps.js`, `importScan(code, file_path = 'input.js')` skýrir statíska `import` og leturfrumtekna dynamic `import()`:

- Skilar `{ rel_li, pkg_li }`, fjarlægur sjálfkrafa tvítekjur og sitja `node:` og `bun:` innbyggðri samlínum, notað í `webc add` fyrir endingarskönnun eininga-háðskapi og safn pakkavnona

### Villukóðar og fastar

Innleitt frá `@webc.site/compile/const.js`:

- Tölulegir villukóðar: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Hamur og markmörk fastar: `MODE_DEV`, `MODE_PROD`, `TARGET_WEB`, `TARGET_LYNX`, `IDENT_RE`
