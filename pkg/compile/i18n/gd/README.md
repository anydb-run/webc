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
  "import { $txt } from '../dom/_.js'\n" +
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

// Dèan dearbhadh is tog paca cànan Web ESM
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

### Leughadh innealan is dreachan

A' cur a-steach bho `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: A' cur an cothrom gu slighean còmhasan aghaidh POSIX
- `realDir(path_str)`: A' canonalachadh slighe dhireachaidh fìor an deidh ceangal samhla a dhearbhadh
- `isDir(path_str)`: A' dearbhadh a bheil slighe ann is a bheil i na dhireach
- `sha(input, len = 12, enc = 'base64url')`：Comhputaich dìomhara SHA-256 gearraichte
- `csvSplit(li)`：Sgaoil liosta paramadairean air an sgaradh le comaigean, le dubhlachdan is earrannan falamh air an toirt air falbh
- `pkgVerRead(dir, fallback = '0.1.0')`：Leugh dreach `package.json` anns an t-seòrsa targaid

### compileNt

A' cur a-steach bho `@webc.site/compile/nt.js`, a' sganadh earrachdan `i18n/<cànas>/_.nt` fo dhireach sònraichte is a' glèidheadh gu pacaidean cànain tro [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) is [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Glacadh rèiteachaidh `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- Às-mhalairt àbhaisteach mar array ESM is modulan gnìomhan saighead; cuir a-steach tar-chur HTML as lugha a rèir feuma; clàraich `lang_li` anns gach earrann `manifest`
- Ann an staid leasachaidh no modh `demo_only`, às-mhalairt pàirtean fa leth/pacaidean taisbeanaidh mar `<comp_key>/<lang>.js`; ann an staid riochdachaidh, cruinnich prìomh phàirtean a rèir cànan is cleachd 12 charactar toiseach SHA-256 ann am base64url mar ainm faidhle; ma tha earrann a dhìth, lìon le cànan tùsail gu fèin-obrachail is clàraich ann an `diag_li`
- A' tilleadh `{ manifest, asset_li, diag_li }`

### checkNt

A' cur a-steach bho `@webc.site/compile/nt.js`, a' ruith sealladh ro-làimh air structar staitigeach is gramadair:

- A' gabhail rèiteachadh `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- A' toirt a-steach gun a bhil aon `_.nt` aig a' char as motha anns gach dhireach cànain, gun a bhil ainmean earrachan a' leantainn cumhaichean aithnichean is luachan cuirte ri sreangan no arrayan sreangan, is a' dearbhadh cùiseilteachd slaidean caochladair [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Sgana is sgrùdadh eisimeileachdan

Import bho `@webc.site/compile/deps.js`：

- `importScan(code, file_path = 'input.js')`：Mìnic `import` statach is `import()` dinamach litireil, agus `{ rel_li, pkg_li }` a thilleadh; dubhlachdan a thoirt air falbh gu fèin-obrachail is pròtacalan togte `node:` is `bun:` a sgaoileadh
- `bareImportFind(out_dir, skip_name = '')`：Sgana gu ath-aithriseach toradh togail `.js`, agus a' chiad `[rel, pkg_li]` a thilleadh far a bheil import pacaidean npm gun ainm fhathast ann (ma chaidh iad uile a thoirt air falbh, tille `null`)

### Còdan mearachd is seasmhaichean

A' cur a-steach bho `@webc.site/compile/const.js`:

- Còdan mearachd àireamhaichte: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Cunbhalain modh: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`
