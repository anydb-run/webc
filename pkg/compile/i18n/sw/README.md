# @webc.site/compile

Maktaba ya zana za compile za mbele-insha, iliyotegemea [oxc-parser](https://www.npmjs.com/package/oxc-parser) na [magic-string](https://www.npmjs.com/package/magic-string).

Kukamilisha majukumu matatu muhimu ya compile: kuandika upya vitambulisho vya `$i18n` ndani ya vipuangu, kuthibitisha na kupakia maneno ya tafsiri ya `.nt` kuwa kipande cha lugha kilichoganda, na kupima vifungo vya maeneo na vifungo vya vyanzo vya nje kwenye msimu.

## Matumizi

Onyesho linatoka [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

```js
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nTransform } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/deps.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

const SRC =
  "import { $i18n } from '@webc.site/i18n'\n" +
  "import { $txt } from '../dom/_.js'\n" +
  "import helper from './helper.js'\n\n" +
  'export default (el, name) =>\n' +
  '  $i18n((hello) => {\n' +
  '    $txt(el, hello(name) + helper())\n' +
  '  })\n'

// Kubadilisha callback ya $i18n kuwa kutegemea nafasi ya orodha katika hali ya uzalishaji, na kuzalisha source map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Kutoa njia za maeneo za moduli na majina ya makundi ya npm za nje kutoka msimu
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Angalia na kujenga kifurushi cha lugha cha Web ESM
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Habari, $[name]\n'
  )
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/en/_.nt'),
    'hello: Hello, $[name]\n'
  )

  await checkNt({ dir_li: ['ui'], cwd: work_dir, from_lang: 'zh' })
  const web_res = await compileNt({
    dir_li: ['ui'],
    cwd: work_dir,
    from_lang: 'zh'
  })

  console.log(
    'web assets:',
    web_res.asset_li.map((a) => a.filename)
  )
} finally {
  rmSync(work_dir, { recursive: true, force: true })
}
```

## API

### i18nTransform

Inatolewa kutoka mwanzo chini cha `@webc.site/compile`, ishara ni `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Kubadilisha kuingiza na kutambulisha `$i18n` kutoka `@webc.site/i18n` na kuiweka `i18nReg` (hali ya uzalishaji) au `i18nDev` (hali ya maendeleo)
- Kuthibitisha kwamba callback lazima iwe arrow function na vigezo vyote viwe vifungo tulivu, na kubadilisha kwa usalama marejeo ya vigezo ambayo hayafichuli kwenye mnyororo wa mkoa (inakumbatia kupanulua kwa sifa za kifaa kifupi kama `{ hello }` -> `{ hello: _l[0] }`)
- Inarudisha `{ code, map, changed }`; ikiwa `$i18n` haijishiriki, inarudisha `changed: false` kama ilivyo

### Mabadiliko ya kupakia vipuangu huru

Kama vile awali, inatolewa kutoka mwanzo chini cha `@webc.site/compile`:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: Kubadilisha `$i18n(...)` kuwa kitambulisho huru cha ESM cha wakati wa utendaji `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: Kubadilisha `cssLoad` na kuingiza maeneo ya `../` kwenye matokeo ya hatua ya kwanza kuwa muundo wa barabara kuu ya kupakia, kujenga CSS iliyopunguzwa na marejeo ya `./svg/<hash>.js` yaliyofuta maelezo, na kubadilisha mwelekeo wa `./i18n/<comp>/`

### Kusoma zana na toleo

Kuingiza kutoka `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: Kubadilisha kwa usawa kuwa njia ya POSIX yenye slash chanya
- `realDir(path_str)`: Njia halisi ya folder baada ya kufafanua linki za alama kwa usawa
- `isDir(path_str)`: Kutambua kama njia ipo na ni folder
- `sha(input, len = 12, enc = 'base64url')`：Kuhesabu muhtasari wa SHA-256 uliosikilizwa
- `csvSplit(li)`：Kugawanya orodha ya vigezo iliyotenganishwa kwa koma, kisha kuondoa marudio na vipande tupu
- `pkgVerRead(dir, fallback = '0.1.0')`：Kusoma nambari ya toleo ya `package.json` katika direktori inayolengwa

### compileNt

Kuingiza kutoka `@webc.site/compile/nt.js`, kupima maneno ya tafsiri ya `i18n/<lugha>/_.nt` kwenye folder iliyoainishwa na kukusanya kama kipande cha lugha kupitia [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) na [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Kukubali usanifu `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- Kutolea usafirishaji chaguo-msingi wa array ya ESM na moduli ya function ya arrow; kama inavyohitajika, jumuisha uhamaji nyembamba wa HTML; kila kipengele cha `manifest` pia kirekodi `lang_li`
- Hali ya maendeleo au hali ya `demo_only` hutolea vipengele vya kipekee / vifurushi vya onesho kwa `<comp_key>/<lang>.js`; hali ya uzalishaji hujumlisha vipengele vikuu kwa lugha na kutumia harufi 12 za kwanza za SHA-256 zilizohamishwa kwa base64url kama jina la faili. Vipengele visivyopo vijazwe kiotomatiki kwa lugha ya chanzo kama mbadala na kurekodiwa kwenye `diag_li`
- Inarudisha `{ manifest, asset_li, diag_li }`

### checkNt

Kuingiza kutoka `@webc.site/compile/nt.js`, kufanya ukaguzi wa awali wa muundo na sintaks:

- Inakumbatia mipangilio `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Kuwajibika: kwenye folder ya kila lugha faili la `_.nt` la moja tu, majina ya vifungo yawe kulingana na kanuni za vifungo na thamani ziwe string au orodha ya string tu, na kuthibitisha uhifadhi wa nafasi za vigezo vya [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Kutafuta na kukagua tegemeo

Kuimport kutoka `@webc.site/compile/deps.js`:

- `importScan(code, file_path = 'input.js')`：Kuchambua `import` za kimiminika na `import()` za kidinamiki zilizomo kama literals; kurudisha `{ rel_li, pkg_li }`, kiondoe marudio kiotomatiki na kucheze protokoli zilizojengwa ndani za `node:` na `bun:`
- `bareImportFind(out_dir, skip_name = '')`：Kutafuta kwa kujirudia katika faili za `.js` za matokeo ya ujenzi; kurudisha `[rel, pkg_li]` ya kwanza ambayo bado ina import ya pakiti ya npm isiyo na njia kamili (ikiwa zote zimeondolewa rudisha `null`)

### Msimbo ya makosa na vigezo vya kudumu

Kuingiza kutoka `@webc.site/compile/const.js`:

- Msimbo ya makosa ya namba: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Thabiti za hali: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`
