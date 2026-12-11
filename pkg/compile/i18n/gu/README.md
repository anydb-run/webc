# @webc.site/compile

[oxc-parser](https://www.npmjs.com/package/oxc-parser) અને [magic-string](https://www.npmjs.com/package/magic-string) પર આધારિત ફ્રન્ટએન્ડ કમ્પાઇલ-ટાઇમ ટૂલ લાઇબ્રેરી.

ત્રણ મુખ્ય કમ્પાઇલેશન કાર્યો પૂર્ણ કરે છે: કમ્પોનન્ટોની અંદરના `$i18n` કૉલ્સને પુનઃલેખિત કરવા, `.nt` અનુવાદ એન્ટ્રીઓને ચકાસીને કૉમ્પેક્ટ ભાષા પૅકોમાં પૅક કરવા અને સોર્સ કોડની રિલેટિવ તથા તૃતીય-પક્ષ પૅકેજ ડિપેન્ડન્સીઓને સ્કેન કરવા.

## ઉપયોગ

ડેમો [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js)માંથી લેવામાં આવ્યો છે:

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

// `$i18n` કૉલબૅક ફંક્શનને પ્રોડક્શન-સ્ટેટ એરે ઇન્ડેક્સ એક્સેસમાં રૂપાંતરિત કરો અને સોર્સ મેપ બનાવો
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// સોર્સ કોડના રિલેટિવ મોડ્યુલ પાથ અને તૃતીય-પક્ષ npm પૅકેજ નામો એક્સ્ટ્રેક્ટ કરો
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Web ESM ભાષા પેકેજ ચકાસીને બનાવો
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: નમસ્તે, $[name]\n'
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

## ઇન્ટરફેસ

### i18nTransform

`@webc.site/compile`ના ડિફૉલ્ટ એન્ટ્રી પોઇન્ટમાંથી એક્સપોર્ટ થાય છે, સિગ્નેચર `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`：

- `@webc.site/i18n`માંથી ઇમ્પોર્ટ થયેલા `$i18n` ઇમ્પોર્ટ અને કૉલ્સને `i18nReg` (પ્રોડક્શન મોડ) અથવા `i18nDev` (ડેવલપમેન્ટ મોડ)થી બદલે છે
- કૉલબૅક આરો ફંક્શન હોવું જોઈએ અને તેના તમામ પેરામીટર શુદ્ધ આઇડેન્ટિફાયર હોવા જોઈએ તે ચકાસે છે; સ્કોપ ચેઇનમાં અનશેડ પેરામીટર રેફરન્સને સુરક્ષિત રીતે પુનઃલેખિત કરે છે (`{ hello }` -> `{ hello: _l[0] }` જેવા ઓબ્જેક્ટ શોર્ટહૅન્ડ પ્રોપર્ટી એક્સપેન્શનને સપોર્ટ કરે છે)
- `{ code, map, changed }` પાછું આપે છે; `$i18n` સાથે સંબંધિત કંઈપણ ન હોય તો મૂળ રીતે `changed: false` પાછું આપે છે

### સ્વતંત્ર કમ્પોનન્ટ પૅકિંગ રૂપાંતરણ

`@webc.site/compile`ના ડિફૉલ્ટ એન્ટ્રી પોઇન્ટમાંથી જ એક્સપોર્ટ થાય છે:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`：`$i18n(...)`ને સ્વતંત્ર ESM રનટાઇમ કૉલ `i18nComp(import.meta.url, ...)`માં પુનઃલેખિત કરે છે
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`：પહેલા તબક્કાના આઉટપુટમાંના `cssLoad` અને `../` રિલેટિવ ઇમ્પોર્ટને રિલીઝ રૂટ ડિરેક્ટરી સ્ટ્રક્ચરમાં પુનઃલેખિત કરે છે, કમ્પ્રેસ્ડ CSS અને ડ્યુપ્લિકેટ-હટાવેલા `./svg/<hash>.js` રેફરન્સ ઇન્જેક્ટ કરે છે તથા `./i18n/<comp>/`ને રિડાયરેક્ટ કરે છે

### સાધનો અને સંસ્કરણ વાંચન

`@webc.site/compile/fs.js`માંથી ઇમ્પોર્ટ કરો:

- `posNorm(path_str)`：સર્વસમાન રીતે POSIX પોઝિટિવ સ્લેશ પાથમાં રૂપાંતરિત કરે છે
- `realDir(path_str)`：સિમ્બોલિક લિંકને નોર્માલાઇઝ અને રિઝોલ્વ કર્યા પછીનો વાસ્તવિક ડિરેક્ટરી પાથ આપે છે
- `isDir(path_str)`：પાથ અસ્તિત્વમાં છે અને ડિરેક્ટરી છે કે નહીં તે નક્કી કરે છે
- `sha(input, len = 12, enc = 'base64url')`：છેદિત SHA-256 સારાંશની ગણતરી કરે છે
- `csvSplit(li)`：કોમાથી અલગ કરેલી, ડુપ્લિકેટ અને ખાલી મૂલ્યો દૂર કરેલી પેરામીટર યાદી
- `pkgVerRead(dir, fallback = '0.1.0')`：લક્ષ્ય ડિરેક્ટરીમાં `package.json` નું સંસ્કરણનંબર વાંચે છે

### compileNt

`@webc.site/compile/nt.js`માંથી ઇમ્પોર્ટ કરો, નિર્દિષ્ટ ડિરેક્ટરીની અંદરની `i18n/<ભાષા>/_.nt` એન્ટ્રીઓ સ્કેન કરો અને [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) તથા [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) દ્વારા તેમને ભાષા પૅકમાં કમ્પાઇલ કરો:

- `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }` કૉન્ફિગરેશન સ્વીકારે છે
- ડિફૉલ્ટ રીતે ESM એરે અને આરો ફંક્શન મોડ્યુલ એક્સપોર્ટ કરે છે; જરૂર પડે ત્યારે અત્યંત સરળ HTML એસ્કેપિંગ સામેલ કરે છે; દરેક `manifest` એન્ટ્રીમાં `lang_li` પણ રેકોર્ડ કરે છે
- ડેવલપમેન્ટ અથવા `demo_only` મોડમાં `<comp_key>/<lang>.js` પ્રમાણે અલગ કમ્પોનેન્ટ/ડેમો પેકેજ આઉટપુટ કરે છે; પ્રોડક્શન મોડમાં ભાષા પ્રમાણે મુખ્ય કમ્પોનેન્ટ એકત્રિત કરે છે અને SHA-256ના પ્રથમ 12 બાઇટના base64urlને ફાઇલ નામ તરીકે ઉપયોગમાં લે છે; ગુમાવેલી એન્ટ્રીઓ માટે સ્વચાલિત રીતે મૂળ ભાષાનું મૂલ્ય ફૉલબૅક તરીકે ભરે છે અને તેને `diag_li`માં નોંધે છે
- `{ manifest, asset_li, diag_li }` પાછું આપે છે

### checkNt

`@webc.site/compile/nt.js`માંથી ઇમ્પોર્ટ કરો, સ્ટેટિક સ્ટ્રક્ચર અને સિન્ટેક્સની પ્રી-રિવ્યૂ કરો:

- `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }` કન્ફિગરેશન સ્વીકારે છે
- દરેક ભાષા ડિરેક્ટરીમાં મહત્તમ એક જ `_.nt` ફાઇલ હોવી જોઈએ, કી નામો આઇડેન્ટિફાયર નિયમોને અનુરૂપ હોવા જોઈએ અને મૂલ્યો માત્ર સ્ટ્રિંગ અથવા સ્ટ્રિંગ એરે હોવા જોઈએ તેને ફરજિયાત ચકાસે છે; તેમજ [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) વેરિએબલ સ્લોટની વૈધતા ચકાસે છે

### ડિપેન્ડન્સી સ્કૅનિંગ અને તપાસ

`@webc.site/compile/deps.js` માંથી આયાત કરો：

- `importScan(code, file_path = 'input.js')`：સ્થિત `import` અને લિટરલ ડાયનેમિક `import()`નું વિશ્લેષણ કરે છે અને `{ rel_li, pkg_li }` પાછું આપે છે; સ્વચાલિત રીતે ડુપ્લિકેટ દૂર કરે છે તથા `node:` અને `bun:` બિલ્ટ-ઇન પ્રોટોકોલને ફિલ્ટર કરે છે
- `bareImportFind(out_dir, skip_name = '')`：બિલ્ડ આઉટપુટની `.js` ફાઇલોને રિકર્સિવ રીતે સ્કૅન કરે છે અને નંગ npm પેકેજ ઇમ્પોર્ટ હજુ ધરાવતી પહેલી `[rel, pkg_li]` પાછી આપે છે (બધા દૂર થઈ જાય તો `null` પાછી આપે છે)

### એરર કોડ અને કોન્સ્ટન્ટ્સ

`@webc.site/compile/const.js`માંથી ઇમ્પોર્ટ કરો:

- ન્યૂમેરિક એરર કોડ: `ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- મોડ કોન્સ્ટન્ટ્સ: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`
