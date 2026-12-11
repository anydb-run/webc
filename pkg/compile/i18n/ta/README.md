# @webc.site/compile

[oxc-parser](https://www.npmjs.com/package/oxc-parser) மற்றும் [magic-string](https://www.npmjs.com/package/magic-string) அடிப்படையிலான முன்புறச் சுருக்கக் காலக் கருவிக் கிடங்கு.

மூன்று முக்கியச் சுருக்கப் பணிகளை முடிக்கிறது: கூறுகளுக்குள் உள்ள `$i18n` அழைப்புகளை மறுவழிசெய்தல், `.nt` மொழிபெயர்ப்புப் பதிவுகளைச் சரிபார்த்து ஒருங்கிணைந்த மொழிபெயர்ப்புத் தொகுப்பாகப் பொதிதல், மூலக் குறியீட்டிலுள்ள சார்புடைய மற்றும் மூன்றாம் தரப்புத் தொகுப்புச் சார்புகளைச் சுராவல் செய்தல்.

## பயன்பாடு

[basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js) இலிருந்து எடுக்கப்பட்ட விளக்கக்காட்சி:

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

// `$i18n` திருப்பி அழைப்புச் செயலியை உற்பத்தி நிலை அணிக் குறியீட்டு அணுகலாக மாற்றி, source map-ஐ உருவாக்குகிறது.
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// மூலக் குறியீட்டின் சார்புடைய மாட்யூல் வழிகளையும் மூன்றாம் தரப்பு npm தொகுப்புகளின் பெயர்களையும் பிரித்தெடுக்கிறது.
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Web ESM மொழிப் பொட்டலத்தைச் சரிபார்த்து உருவாக்குதல்
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: வணக்கம், $[name]\n'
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

## இடைமுகம்

### i18nTransform

`@webc.site/compile` இன் இயல்புநிலை நுழைவுப் புள்ளியிலிருந்து ஏற்றுமதி செய்யப்படுகிறது; கையொப்பம் `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- `@webc.site/i18n` இலிருந்து வரும் `$i18n` இறக்குமதிகளையும் அழைப்புகளையும் `i18nReg` (உற்பத்தி நிலை) அல்லது `i18nDev` (உருவாக்க நிலை) ஆக்களால் மாற்றுகிறது.
- திருப்பி அழைப்பு கட்டாயம் அம்புச் செயலியாகவும், அதன் வடிவ மாறிகள் அனைத்தும் தூய அடையாளங்களாகவும் இருக்க வேண்டும் என்பதைச் சரிபார்க்கிறது; மறைக்கப்படாத மாறி குறிப்புகளைச் செயல்பாட்டுச் சங்கிலிக்குள் பாதுகாப்பாக மறுவழிசெய்கிறது (`{ hello }` -> `{ hello: _l[0] }` போன்ற பொருள் சுருக்கப்பட்ட பண்பு விரிவாக்கங்களை ஆதரிக்கிறது).
- `{ code, map, changed }` என்பதைத் திருப்பி அளிக்கிறது; `$i18n` தொடர்பான மாற்றங்கள் இல்லையெனில் `changed: false` என்பதை அப்படியே திருப்பி அளிக்கிறது.

### தனித்தனி கூறுகளைப் பொதிந்து மாற்றுதல்

`@webc.site/compile/fs.js` இலிருந்து இறக்குமதி செய்யவும்:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`：`$i18n(...)`-ஐ தனித்த ESM ரன்டைம் அழைப்பான `i18nComp(import.meta.url, ...)`-ஆக மறுஎழுதுதல்
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`：முதல் படியின் வெளியீடுகளிலுள்ள `cssLoad` மற்றும் `../` சார்பு இறக்குமதிகளை வெளியீட்டு மூலக் கோப்புறை அமைப்பாக மாற்றி, சுருக்கப்பட்ட CSS-ஐ செலுத்தி, மீளுருவாக்கப்பட்ட `./svg/<hash>.js` குறிப்புகளைச் சேர்த்து, `./i18n/<comp>/`-ஐ மறுதிசைவு செய்தல்

### கருவிகள் மற்றும் பதிப்பு படிப்பு

`@webc.site/compile/fs.js`-இலிருந்து இறக்குமதி செய்தல்:

- `posNorm(path_str)`：பாதைகளை ஒரே மாதிரியாக POSIX நேர்கோட்டுப் பாதைகளாக மாற்றுதல்
- `realDir(path_str)`：சின்னப் பாதைகளை இயல்பாக்கி, அவற்றைத் தீர்மானித்த பின்னரான உண்மையான கோப்புறைப் பாதையைப் பெறுதல்
- `isDir(path_str)`：பாதை இருப்பதாகவும் அது ஒரு கோப்புறையாகவும் இருப்பதைச் சரிபார்த்தல்
- `sha(input, len = 12, enc = 'base64url')`：குறைக்கப்பட்ட SHA-256 சுருக்கத்தைக் கணக்கிடுதல்
- `csvSplit(li)`：கம்மா வினையால் பிரிக்கப்பட்ட, நகல் அகற்றிய, காலி அகற்றிய அளவுருப் பட்டியலைப் பிரித்தல்
- `pkgVerRead(dir, fallback = '0.1.0')`：இலக்கு கோப்புறையில் உள்ள `package.json` பதிப்பு எண்ணைப் படித்தல்

### compileNt

`@webc.site/compile/nt.js`-இலிருந்து இறக்குமதி செய்து, குறிப்பிட்ட கோப்புறையிலுள்ள `i18n/<மொழி>/_.nt` சொற்களைத் தேடி, [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) மற்றும் [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) மூலம் மொழிப் பொட்டலங்களாகத் தொகுத்தல்:

- `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }` என்ற அமைப்பை ஏற்றுக்கொள்ளுதல்
- இயல்பு ஏற்றுமதியாக ESM அணியும் அம்புச் சார்பு அலகுகளும் வெளியீடு; தேவைக்கேற்ப மிக எளிய HTML எஸ்கேப் உள்ளமைத்தல்; ஒவ்வொரு `manifest` உள்ளீட்டிலும் `lang_li`-யும் பதிவு செய்தல்
- உருவாக்க நிலை அல்லது `demo_only` பயன்முறையில் `<comp_key>/<lang>.js` வடிவில் தனித்தனி கூறு/காட்சிப்படுத்தல் பொதிகள் வெளியீடு; உற்பத்தி நிலையில் மொழி அடிப்படையில் முதன்மைக் கூறுகளை ஒருங்கிணைத்து, SHA-256-இன் முதல் 12 இலக்கங்களை base64url வடிவில் கோப்புப் பெயராகப் பயன்படுத்துதல்; காணாத உள்ளீடுகளுக்கு மூல மொழியைத் தானாகப் பயன்படுத்தி நிரப்பி, `diag_li`-யில் பதிவு செய்தல்
- `{ manifest, asset_li, diag_li }`-ஐத் திருப்பி அனுப்புதல்

### checkNt

`@webc.site/compile/nt.js`-இலிருந்து இறக்குமதி செய்து, நிலையான கட்டமைப்பு மற்றும் இலக்கண முன்னச்சரிப்பைச் செய்தல்:

- `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }` அமைப்பை ஏற்றுக்கொள்ளுதல்
- ஒவ்வொரு மொழிக் கோப்புறையிலும் அதிகபட்சம் ஒரே `_.nt` கோப்பு மட்டுமே இருக்க வேண்டும் என்பதைக் கட்டாயப்படுத்துதல்; சாவிப் பெயர்கள் அடையாளவியல் விதிமுறைகளுக்கு இணங்க இருக்க வேண்டும் மற்றும் மதிப்புகள் சரம் அல்லது சர அணியாக மட்டுமே இருக்க வேண்டும் என்பதைச் சரிபார்த்தல்; மேலும் [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) மாறி இடங்களின் செல்லுபடுதன்மையையும் சரிபார்த்தல்

### சார்பு தேடல் மற்றும் சரிபார்ப்பு

`@webc.site/compile/deps.js` இலிருந்து இறக்குமதி:

- `importScan(code, file_path = 'input.js')`：நிலையான `import` மற்றும் உருப்படி முறையிலான `import()`-களைப் பகுப்பாய்வு செய்து `{ rel_li, pkg_li }` திருப்புகிறது; நகல்களைத் தானாக அகற்றி, `node:` மற்றும் `bun:` உள்ளமைந்த நெறிமுறைகளை வடிகட்டுகிறது
- `bareImportFind(out_dir, skip_name = '')`：கட்டமைப்பு வெளியீடு `.js` கோப்புகளை மரபணு முறையில் தேடிக் காண்டு, இன்னும் நிர்வாகமற்ற npm சார்பு இறக்குமதிகளைக் கொண்ட முதல் `[rel, pkg_li]`-ஐத் திருப்புகிறது (அனைத்தும் நீக்கப்பட்டால் `null` திருப்புகிறது)

### தவறு குறியீடுகள் மற்றும் மாறிலிகள்

`@webc.site/compile/const.js`-இலிருந்து இறக்குமதி செய்தல்:

- எண்ணியல் தவறு குறியீடுகள்: `ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- முறை மாறிலிகள்: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`
