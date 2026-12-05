# @webc.site/compile

[oxc-parser](https://www.npmjs.com/package/oxc-parser) আৰু [magic-string](https://www.npmjs.com/package/magic-string)ৰ ওপৰত ভিত্তি কৰি নিৰ্মিত ফ্ৰণ্টএণ্ড সংকলন-কালীয়া সঁজুলি-লাইব্ৰেৰী।

তিনিটা মূল সংকলন কাম সম্পূৰ্ণ কৰে: উপাদানৰ ভিতৰৰ `$i18n` আহ্বান পুনৰলিখন, `.nt` অনুবাদ প্ৰৱেশ পৰীক্ষা কৰি ঘন ভাষা-পেকেজ হিচাপে পেকেজিং, উৎস-কোডৰ আপেক্ষিক আৰু তৃতীয়-পক্ষৰ পেকেজ নিৰ্ভৰশীলতা স্ক্যান।

## ব্যৱহাৰ

দৃষ্টান্ত [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js)-ৰ পৰা:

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

// $i18n কলবেক ফাংচনক উৎপাদন-অৱস্থাৰ এৰে-এ পিন্ডাক্স এক্সেসলৈ ৰূপান্তৰ কৰি source map উৎপন্ন কৰে
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// উৎস-কোডৰ আপেক্ষিক মডিউল পথ আৰু তৃতীয়-পক্ষৰ npm পেকেজৰ নাম নিস্কৰণ
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Web ESM আৰু Lynx JSON ভাষা-পেকেজ পৃথককৈ পৰীক্ষা কৰি নিৰ্মাণ কৰে
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: নমস্কাৰ, $[name]\n'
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

## ইণ্টাফেছ

### i18nTransform

`@webc.site/compile` ৰ নিৰ্দিষ্ট এণ্ট্ৰী-পয়েণ্টৰ পৰা প্ৰবাহিত, চিগনেচাৰ `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- `@webc.site/i18n`-ৰ পৰা `$i18n` প্ৰৱেশ আৰু আহ্বানক `i18nReg` (উৎপাদন মোড) বা `i18nDev` (বিকাশ মোড)-ৰ সৈতে স্থাপন কৰে
- পৰীক্ষা কৰে যে কলবেকে অ্যারো ফাংচন হ'ব লাগে আৰু সকলো পৰামিটাৰ বিশুধি চিহ্ন হ'ব লাগে, স্কপ চেইনৰ ভিতৰত প্ৰৱৰণ নোহোৱা পৰামিটাৰ-প্ৰতীকক নিৰাপদভাৱে পুনৰলিখন কৰে (বস্তু সংক্ষিপ্ত ধৰ্ম-প্ৰসাৰণৰ দৰে `{ hello }` -> `{ hello: _l[0] }` সমৰ্থিত)
- `{ code, map, changed }` উত্সৰণ কৰে; `$i18n` জড়িত নহ'লে মুখৰে মুখ `changed: false` উত্সৰণ কৰে

### স্বতন্ত্ৰী উপাদান পেকেজিং ৰূপান্তৰ

একশেৰেই `@webc.site/compile` ৰ নিৰ্দিষ্ট এণ্ট্ৰী-পয়েণ্টৰ পৰা প্ৰবাহিত:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: `$i18n(...)` ক স্বতন্ত্ৰী ESM ৰাণটাইম আহ্বান `i18nComp(import.meta.url, ...)`-ত পুনৰলিখন কৰে
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: প্ৰথম পদৰ প্ৰত্টি ফলত `cssLoad` আৰু `../` আপেক্ষিক প্ৰৱেশক প্ৰকাশ-মূল ফোল্ডাৰ গঠনলৈ পুনৰলিখন কৰি, সংকোচিত CSS আৰু পুনৰাবৃত্তি-নিৰসিত `./svg/<hash>.js` প্ৰতীক নিৱেশন কৰি `./i18n/<comp>/` পুনৰ্নিৰ্দেশন কৰে

### ফাইল পথ সঁজুলি

`@webc.site/compile/fs.js`-ৰ পৰা প্ৰৱেশ কৰা হয়:

- `posNorm(path_str)`: POSIX দ্বিতীয়া ঝিকৰি পথলৈ একীকৰিতভাৱে ৰূপান্তৰ কৰে
- `realDir(path_str)`: চিংক লিংক বিশ্লেষণৰ পিছত মানানসই প্ৰকৃত ফোল্ডাৰ পথ
- `isDir(path_str)`: পথটো আছে নে নাই আৰু ই এটা ফোল্ডাৰ নে নাই, সেয়া সোধা

### compileNt

`@webc.site/compile/nt.js`-ৰ পৰা প্ৰৱেশ কৰা হয়, নিৰ্দেশিত ফোল্ডাৰৰ তলৰ `i18n/<ভাষা>/_.nt` প্ৰৱেশ স্ক্যান কৰি [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) আৰু [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) ৰ জৰিয়তে ভাষা-পেকেজলৈ সংকলন কৰে:

- কনফিগাৰেশ্যন `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }` গ্ৰহণ কৰে
- `target: 'web'` (নিৰ্দিষ্ট প্ৰৱাহিত ESM এৰে-এ আৰু অ্যারো ফাংচন মডিউল নিৰ্গত কৰে, প্ৰয়োজনমতে বন্য সৰ্বনিম্ন HTML এচ্কেপ) আৰু `target: 'lynx'` (ঘন JSON খণ্ড-এৰে-এ নিৰ্গত কৰে) সমৰ্থন কৰে
- বিকাশ-অৱস্থাত `<comp_key>/<lang>.js` ৰ মাজেৰে এটা উপাদান-পেকেজ নিৰ্গত কৰে; উৎপাদন-অৱস্থাত ভাষাৰ ভিত্তিত সকলো উপাদান সমষ্টি কৰি SHA-256-ৰ প্ৰথম 12 অক্ষৰ base64url ক ফাইল-নাম হিচাপে ব্যৱহাৰ কৰে, অনুপস্থিত প্ৰৱেশ স্বয়ংক্ৰিয়ভাৱে উৎস-ভাষাৰ পৰা পিছলৈ ফৰাই ভৰণ কৰি `diag_li`-ত টুকি ৰাখে
- `{ manifest, asset_li, diag_li }` উত্সৰণ কৰে

### checkNt

`@webc.site/compile/nt.js`-ৰ পৰা প্ৰৱেশ কৰা হয়, স্টেটিক গঠন আৰু ব্যাকৰণ পূৰ-পৰীক্ষা পালন কৰে:

- কনফিগাৰেশ্যন `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }` গ্ৰহণ কৰে
- প্ৰতিটো ভাষা-ফোল্ডাৰৰ ভিতৰত অধিকতম এটা `_.nt` ফাইল থাকিব লাগে, কিৰ নাম চিহ্ন-নিয়ম মানি চলা আৰু মান কেৱল স্ট্ৰিং বা স্ট্ৰিং এৰে-এ হ'ব লাগে, আৰু [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) ভৰিয়বল স্লটৰ সঠিকতা পৰীক্ষা কৰা হয়

### importScan

`@webc.site/compile/deps.js`-ৰ পৰা প্ৰৱেশ কৰা হয়, `importScan(code, file_path = 'input.js')` স্টেটিক `import` আৰু লিটেৰেল গতিশীল `import()` বিশ্লেষণ কৰে:

- `{ rel_li, pkg_li }` উত্সৰণ কৰে, স্বয়ংক্ৰিয়ভাৱে পুনৰাবৃত্তি নিৰসন আৰু `node:` আৰু `bun:` নিৰ্গত প্ৰ'ট'ক'ল চিৰণ কৰি, `webc add` ৰ পুনৰাবৃত্তি উপাদান-নিৰ্ভৰশীলতা বিশ্লেষণ আৰু পেকেজ-নাম সংগ্ৰহৰ বাবে ব্যৱহাৰ হয়

### ত্ৰুটি-কোড আৰু ধ্ৰুৱক

`@webc.site/compile/const.js`-ৰ পৰা প্ৰৱেশ কৰা হয়:

- সংখ্যাগত ত্ৰুটি-কোড: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- মোড আৰু লক্ষ্য ধ্ৰুৱক: `MODE_DEV`, `MODE_PROD`, `TARGET_WEB`, `TARGET_LYNX`, `IDENT_RE`
