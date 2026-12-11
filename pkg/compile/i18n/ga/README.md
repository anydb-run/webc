# @webc.site/compile

Leabharlann uirlisí ardeil in tráth compaifil atá bunaithe ar [oxc-parser](https://www.npmjs.com/package/oxc-parser) agus [magic-string](https://www.npmjs.com/package/magic-string).

Comhlánaíonn trí theasc láithreacha compaifil: athscríobhú glaochanna `$i18n` laistigh de chomhpháir, seiceáil agus pacáil iontrálacha aistrithe `.nt` ina bpacáistí teanga dlúth, agus anailís ar bhuan-rochtainní choibhéiseacha agus ar phacáistí treaspháirtí sa bhunacramh.

## Úsáid

Sampla ó [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

// Tiontaigh gáirí $i18n go rochtainn in-neacsanna luaidhe don stádas táirgthe, agus déan source map a ghiniúint
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Tarraing cosáin mhódúil choibhéiseacha agus ainmneanna pacáistí npm treaspháirtí ón mbunacramh
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Seiceáil agus tóg paca teanga Web ESM
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Dia duit, $[name]\n'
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

## Comhéagair

### i18nTransform

Eascaoide ó phas réamhshocraithe `@webc.site/compile`, sainínse `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Athraíonn ionchodú agus glaochanna `$i18n` ó `@webc.site/i18n` go `i18nReg` (modh táirgthe) nó `i18nDev` (modh forbartha)
- Seiceálann go bhfuil gach gáir mar fheidhm saigheada agus gach paraiméadar mar aithintitheoir glan; athscríobhann go sábháilte tagairtí paraiméadracha nach scagtar laistigh den sncraint raon (tacaíonn le leathnú airí theacsa mar `{ hello }` -> `{ hello: _l[0] }`)
- Filleann `{ code, map, changed }`; nuair nach mbaintear le `$i18n`, filleann mar atá le `changed: false`

### Pacáil agus tionscáil comhpháir neamhspleách

Eascaoide ón bpass réamhshocraithe `@webc.site/compile` freisin:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: athscríobhann `$i18n(...)` ina ghlaó rith-ama ESM neamhspleách `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: athscríobhann `cssLoad` agus ionchoduithe coibhéiseacha `../` as toradh an chéad chéime go struchtúr bhun-eisbhite, cuireann CSS caomaithe agus tagairtí `./svg/<hash>.js` dhéagaithe isteach agus athchúlaíonn `./i18n/<comp>/`

### Léamh uirlisí agus leagain

Ionchodaithe ó `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: tiontaíonn go cosáin sláinte-aghaidh POSIX go hinmhian
- `realDir(path_str)`: normalaíonn agus réitíonn an cosán eangaile fíor i ndiaidh naisc shimplí
- `isDir(path_str)`: cinntíonn an bhfuil an cosán ann agus an bhfuil sé ina eangaile
- `sha(input, len = 12, enc = 'base64url')`：Ríomh an t-athrá gearrtha SHA-256
- `csvSplit(li)`：Roinn liosta paraiméad scartha de réir comaig, baint dáthúlachta agus réimsí fholama
- `pkgVerRead(dir, fallback = '0.1.0')`：Léamh uimhir an leagain as `package.json` sa chomhadlann sprioc

### compileNt

Ionchodaithe ó `@webc.site/compile/nt.js`, scanann iontrálacha `i18n/<teanga>/_.nt` faoi eangaile ar leith agus déanann iad a chompaíl ina bpacáistí teanga trí [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) agus [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Glactar leis an gcumraíocht `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- Aschur eagar réamhshocraithe ar aghaidh ESM agus modúl feidhme saighead; cuir eascáiltear HTML íseal isteach de réir mar is gá; taifeadann gach eintreis `manifest` `lang_li` freisin
- I mbád forbartha nó `demo_only`, aschur comhpháirteanna/pacáistí léirithe samplacha neamhspleácha de réir `<comp_key>/<lang>.js`; i mbád táirge, comhtháthaigh príomhchomhpháirteanna de réir teanga agus bain úsáid as 12 carachtar tosaigh SHA-256 i base64url mar ainm comhaid; má tá téarma in easnamh, líon isteach go huathoibríoch leis an teanga fhoinsíoch agus taifead in `diag_li`
- Filleann `{ manifest, asset_li, diag_li }`

### checkNt

Ionchodaithe ó `@webc.site/compile/nt.js`, rithíonn seiceáil réamh-structúr staitiúil agus sintseis:

- Ghlacann socrú `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Cuireann srian ar a mhéad aon fhaidhle `_.nt` amháin faoi gach eangaile teanga, go bhfuil ainmneacha eochrach i gcomhréir le rialacha aithintithe agus go gcríochnaíonn luachanna mar theaghlach nó mar liosta theaghlach, agus seiceáil leasacht sholáthan athróga [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Scanadh agus seiceáil spleáchais

Iompórtáil ó `@webc.site/compile/deps.js`：

- `importScan(code, file_path = 'input.js')`：Díchódáil `import` statach agus `import()` dinimiciúil i bhfoirm litreacha; tairg `{ rel_li, pkg_li }`, neamhdhéanta agus scagtha prótacail ionsuithe `node:` agus `bun:` go huathoibríoch
- `bareImportFind(out_dir, skip_name = '')`：Scanadh athchúrsach ar tháirgí tógála `.js`; tairg an chéad `[rel, pkg_li]` ina bhfuil iompórtáil phacáiste npm amhairc fós ann (tairg `null` má chuirtear deireant leo go léir)

### Códais earráide agus tairisigh

Ionchodaithe ó `@webc.site/compile/const.js`:

- Códais earráide uimhriúla: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Tairisigh mhóid: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`
