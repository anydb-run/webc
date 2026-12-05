# @webc.site/compile

Leabhar-lann uidsichean glèidheadh airson a' chuibhleadaireachd aghaidh, stèidhichte air [oxc-parser](https://www.npmjs.com/package/oxc-parser) is [magic-string](https://www.npmjs.com/package/magic-string).

A' cur seachad trì gnìomhan crìche glèidheadh: ath-sgrìobhadh gairmean `$i18n` taobh a-staigh co-phàirtean, dearbhadh is pacadh earrachdan eadar-theangaichte `.nt` mar phacaidean cànain dhùmha, agus sganadh còd gualach airson eisimeileachdan pacaidean coimeasach is a' chiud phàrtaidh.

## Cleachdadh

Eilbh bho [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

// A' tionndadh ghnìomhan gairm $i18n gu ruigsinneachd innleagsan array ann am modh cinneasachaidh, is a' gineadh source map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// A' toirt a-mach slighean moduile coimeasach a' chòd gualach is ainmean pacaidean npm a' chiud phàrtaidh
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// A' dearbhadh is a' togail pacaidean cànain Web ESM is Lynx JSON gu faiceach
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Halò, $[name]\n'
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

## Eadar-aghaidh

### i18nTransform

A' cur a-mach bho chnuas-chinn `@webc.site/compile` àbhaisteach, comharra `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- A' cur `i18nReg` (modh cinneasachaidh) no `i18nDev` (modh leasachaidh) ann an àite àicheadan is gairmean `$i18n` bho `@webc.site/i18n`
- A' dearbhadh gu bheil a' ghnìomh gairm na ghnìomh saighead is gu bheil na paramadairean uile na aithnichean glan, a' sgrìobhadh air ais gu sàbhailte iomraidhean paramadair nach eil air an sgòthachadh taobh a-staigh sèine sgòp (a' taic le leudachadh feartan geàrr-uidhir oidhirp mar `{ hello }` -> `{ hello: _l[0] }`)
- A' tilleadh `{ code, map, changed }`; nuair nach eil `$i18n` an sàs, a' tilleadh `changed: false` mar as trice

### Tionndadh pacaidh co-phàirt neo-eisimeileach

A' cur a-mach cuideachd bho chnuas-chinn `@webc.site/compile` àbhaisteach:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: A' sgrìobhadh air ais `$i18n(...)` mar ghairm ruintìm ESM neo-eisimeileach `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: A' sgrìobhadh air ais `cssLoad` is àicheadan coimeasach `../` ann an toradh a' chiad cheum gu structar slighe freumh foillseachaidh, a' cur a-steach CSS brùite is iomraidhean `./svg/<hash>.js` dùmhaichte is a' stiùradh air ais `./i18n/<comp>/`

### Uidsichean slighe faile

A' cur a-steach bho `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: A' cur an cothrom gu slighean còmhasan aghaidh POSIX
- `realDir(path_str)`: A' canonalachadh slighe dhireachaidh fìor an deidh ceangal samhla a dhearbhadh
- `isDir(path_str)`: A' dearbhadh a bheil slighe ann is a bheil i na dhireach

### compileNt

A' cur a-steach bho `@webc.site/compile/nt.js`, a' sganadh earrachdan `i18n/<cànas>/_.nt` fo dhireach sònraichte is a' glèidheadh gu pacaidean cànain tro [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) is [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- A' gabhail rèiteachadh `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }`
- A' taic le `target: 'web'` (a' cur a-mach array ESM àicheadh àbhaisteach is moduil ghnìomh saighead, le dìon HTML beag air a thaghadh mar a dh'fheumar) is `target: 'lynx'` (a' cur a-mach arrayan fragment JSON dhùmha)
- Ann am modh leasachaidh, a' cur a-mach paca aonair co-phàirt mar `<comp_key>/<lang>.js`; ann am modh cinneasachaidh, a' cruinneachadh a h-uile co-phàirt a rèir cànain is a' cleachdadh a' chiad 12 caractar de SHA-256 base64url mar ainm-fhaile, le earrachdan a dhìth air an lìonadh gu fèin-ghluasadach le cànas tùs agus air an clàradh ann an `diag_li`
- A' tilleadh `{ manifest, asset_li, diag_li }`

### checkNt

A' cur a-steach bho `@webc.site/compile/nt.js`, a' ruith sealladh ro-làimh air structar staitigeach is gramadair:

- A' gabhail rèiteachadh `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- A' toirt a-steach gun a bhil aon `_.nt` aig a' char as motha anns gach dhireach cànain, gun a bhil ainmean earrachan a' leantainn cumhaichean aithnichean is luachan cuirte ri sreangan no arrayan sreangan, is a' dearbhadh cùiseilteachd slaidean caochladair [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### importScan

A' cur a-steach bho `@webc.site/compile/deps.js`, `importScan(code, file_path = 'input.js')` a' mìneachadh `import` staitigeach is `import()` dinimicioll litearail:

- A' tilleadh `{ rel_li, pkg_li }`, a' dùmhaich gu fèin-ghluasadach is a' sgrìonadh protocols a-staigh `node:` is `bun:`, air a chleachdadh airson fuasgladh eisimeileachd co-phàirt luaitheach `webc add` is cruinneachadh ainmean pacaidean

### Còdan mearachd is seasmhaichean

A' cur a-steach bho `@webc.site/compile/const.js`:

- Còdan mearachd àireamhaichte: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Seasmhaichean modh is targaid: `MODE_DEV`, `MODE_PROD`, `TARGET_WEB`, `TARGET_LYNX`, `IDENT_RE`
