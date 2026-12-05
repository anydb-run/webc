# @webc.site/compile

[oxc-parser](https://www.npmjs.com/package/oxc-parser) మరియు [magic-string](https://www.npmjs.com/package/magic-string) ఆధారిత ఫ్రంట్‌ఎండ్ కాంపైల్-టైమ్ టూల్‌లైబ్రరీ.

మూడు ప్రధాన కాంపైలేషన్ పనిలను పూర్తి చేస్తుంది: కాంపోనెంట్లలోని `$i18n` కాల్స్‌ను రీవ్రైట్ చేయడం, `.nt` అనువాద ఎంట్రీలను పరిశీలించి కంపాక్ట్ భాషా ప్యాక్‌లుగా బండ్ల్ చేయడం, సోర్స్ కోడ్‌లోని రిలేటివ్ మరియు థర్డ్-పార్టీ ప్యాక్ డిపెండెన్సీలను స్కాన్ చేయడం.

## వినియోగం

డెమో [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js) నుండి:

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

// $i18n కాల్‌బ్యాక్ ఫంక్షన్‌లను ప్రొడక్షన్-మోడ్‌లో ఏరే ఐండెక్స్ యాక్సెస్‌గా మార్చి, సోర్స్ మ్యాప్‌ను జనరేట్ చేస్తుంది
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// సోర్స్ కోడ్‌లోని రిలేటివ్ మోడ్యూల్ పాస్లు మరియు థర్డ్-పార్టీ npm ప్యాక్ పేర్లను ఎక్స్‌ట్రాక్ట్ చేస్తుంది
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Web ESM మరియు Lynx JSON భాషా ప్యాక్‌లను పరిశీలించి వేరువేరుగా బీల్డ్ చేస్తుంది
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: నమస్కారం, $[name]\n'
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

## ఇంటర్‌ఫేస్

### i18nTransform

`@webc.site/compile` డిఫాల్ట్ ఎంట్రీ నుండి ఎక్స్‌పోర్ట్ చేయబడుతుంది, సైగ్నేచర్ `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- `@webc.site/i18n` నుండి వచ్చే `$i18n` ఇంపోర్ట్‌లు మరియు కాల్స్‌ను `i18nReg` (ప్రొడక్షన్ మోడ్) లేదా `i18nDev` (డివలప్మెంట్ మోడ్) గా రిప్లేస్ చేస్తుంది
- కాల్‌బ్యాక్ అరో ఫంక్షన్ అయి ఉండవలసి ఉండాలని మరియు ఫార్మ్ పరామితులు అన్నీ ప్యూర్ ఐడెంటిఫైయర్లు అయి ఉండవలసి ఉండాలని పరిశీలించుతుంది, స్కోప్ చైన్‌లో యూన్‌షాడోడ్ పరామితీ రెఫరెన్స్‌లను సేఫ్‌గా రీవ్రైట్ చేస్తుంది (ఆబ్జెక్ట్ షార్ట్‌హ్యాండ్ ప్రాపర్టీ ఎక్స్‌పాన్షన్‌లకు మద్దతు ఇస్తుంది `{ hello }` -> `{ hello: _l[0] }`)
- `{ code, map, changed }` రిటర్న్ చేస్తుంది; `$i18n` సంబంధం లేనప్పుడు అసలుగా `changed: false` రిటర్న్ చేస్తుంది

### స్టాండాలన్ కాంపోనెంట్ బండ్లింగ్ ట్రాన్స్‌ఫర్మేషన్

అదే `@webc.site/compile` డిఫాల్ట్ ఎంట్రీ నుండి ఎక్స్‌పోర్ట్ చేయబడుతుంది:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: `$i18n(...)` ను స్టాండాలన్ ESM రట్టైమ్ కాల్ `i18nComp(import.meta.url, ...)` గా రీవ్రైట్ చేస్తుంది
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: మొదటి దశ ఫలితంలోని `cssLoad` మరియు `../` రిలేటివ్ ఇంపోర్ట్‌లను పబ్లిష్ రూట్ డైరెక్టరీ నిర్మాణం గా రీవ్రైట్ చేస్తుంది, మినీఫైడ్ CSS మరియు డి-డూప్లికేటెడ్ `./svg/<hash>.js` రెఫరెన్స్‌లను ఇంజెక్ట్ చేసి `./i18n/<comp>/` ను రీడైరెక్ట్ చేస్తుంది

### ఫైల్ పాస్ టూల్స్

`@webc.site/compile/fs.js` నుండి ఇంపోర్ట్ చేయబడుతుంది:

- `posNorm(path_str)`: యూనిఫామ్‌గా POSIX ఫార్వర్డ్-స్లాష్ పాస్‌లుగా కన్వర్ట్ చేస్తుంది
- `realDir(path_str)`: సిమ్బోలిక్ లింక్‌లను రిసాల్వ్ చేయడం తర్వాత నిర్మాణాత్మక అసలైన డైరెక్టరీ పాస్
- `isDir(path_str)`: పాస్ అంస్‌టాండ్ మరియు డైరెక్టరీ అని పరీక్షిస్తుంది

### compileNt

`@webc.site/compile/nt.js` నుండి ఇంపోర్ట్ చేయబడుతుంది, నిర్దేశించిన డైరెక్టరీల క్రింది `i18n/<భాష>/_.nt` ఎంట్రీలను స్కాన్ చేసి [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) మరియు [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) ద్వారా భాషా ప్యాక్‌లుగా కాంపైల్ చేస్తుంది:

- కాన్ఫిగ `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }` స్వీకరిస్తుంది
- `target: 'web'` (డిఫాల్ట్ ఎక్స్‌పోర్ట్ ESM ఏరే మరియు అరో ఫంక్షన్ మోడ్యూల్‌లు అప్యూట్ చేయడం, అవసరం అయినప్పుడు మినీమల్ HTML ఎస్‌కేపింగ్‌ను బుయిల్ట్-ఇన్ చేయడం) మరియు `target: 'lynx'` (కంపాక్ట్ JSON ఫ్రాగ్‌మెంట్ ఏరే అప్యూట్) మద్దతిస్తుంది
- డివలప్మెంట్ మోడ్‌లో `<comp_key>/<lang>.js`గా ఒకే కాంపోనెంట్ ప్యాక్‌ను అప్యూట్ చేస్తుంది; ప్రొడక్షన్ మోడ్‌లో భాషా ప్రకారం అన్ని కాంపోనెంట్‌లను అగ్రిగేట్ చేసి SHA-256 మొదటి 12 అక్షరాల base64url‌ను ఫైల్ పేరుగా ఉపయోగిస్తుంది, తప్పిన ఎంట్రీలను ఆటోమేటిక్‌గా సోర్స్ భాష ఫాల్‌బ్యాక్‌తో పూరించి `diag_li` లో రికార్డ్ చేస్తుంది
- `{ manifest, asset_li, diag_li }` రిటర్న్ చేస్తుంది

### checkNt

`@webc.site/compile/nt.js` నుండి ఇంపోర్ట్ చేయబడుతుంది, స్టాటిక్ నిర్మాణం మరియు సింటాక్స్ ప్రీ-చెక్ నిర్వహిస్తుంది:

- కాన్ఫిగ `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }` స్వీకరిస్తుంది
- ప్రతి భాషా డైరెక్టరీలో హౌమోస్త ఒకే `_.nt` ఫైల్ ఉండవలసి ఉండేది, కీ పేర్లు ఐడెంటిఫైయర్ నియమాలకు అనుగుణంగా ఉండవలసి ఉండేది మరియు విలువలు స్ట్రింగ్ లేదా స్ట్రింగ్ ఏరే మాత్రమే అని అంఫోర్స్ చేస్తుంది, [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) వేరియబుల్ స్లాట్ పరిచాలకత్వాన్ని పరిశీలించుతుంది

### importScan

`@webc.site/compile/deps.js` నుండి ఇంపోర్ట్ చేయబడుతుంది, `importScan(code, file_path = 'input.js')` స్టాటిక్ `import` మరియు లిటరల్ డైనమిక్ `import()`‌ను పార్స్ చేస్తుంది:

- `{ rel_li, pkg_li }` రిటర్న్ చేస్తుంది, ఆటోమేటిక్‌గా డి-డూప్లికేట్ చేసి `node:` మరియు `bun:` బుయిల్ట్-ఇన్ ప్రోటోకాల్స్‌ను ఫిల్టర్ చేస్తుంది, `webc add` రిక్రసివ్ కాంపోనెంట్ డిపెండెన్సీ రిసాల్యూషన్ మరియు ప్యాక్ పేరు సేకరణకు ఉపయోగిస్తుంది

### ఎర్రో కోడ్‌లు మరియు కాంస్టెంట్లు

`@webc.site/compile/const.js` నుండి ఇంపోర్ట్ చేయబడుతుంది:

- న్యూమరిక్ ఎర్రో కోడ్‌లు: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- మోడ్ మరియు టార్గెట్ కాంస్టెంట్లు: `MODE_DEV`, `MODE_PROD`, `TARGET_WEB`, `TARGET_LYNX`, `IDENT_RE`
