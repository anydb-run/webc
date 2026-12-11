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
  "import { $txt } from '../dom/_.js'\n" +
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

// Web ESM ভাষা পেকেজ পৰীক্ষা কৰি নিৰ্মাণ কৰক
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

### সঁজুলি আৰু সংস্কৰণ পঢ়া

`@webc.site/compile/fs.js`-ৰ পৰা প্ৰৱেশ কৰা হয়:

- `posNorm(path_str)`: POSIX দ্বিতীয়া ঝিকৰি পথলৈ একীকৰিতভাৱে ৰূপান্তৰ কৰে
- `realDir(path_str)`: চিংক লিংক বিশ্লেষণৰ পিছত মানানসই প্ৰকৃত ফোল্ডাৰ পথ
- `isDir(path_str)`: পথটো আছে নে নাই আৰু ই এটা ফোল্ডাৰ নে নাই, সেয়া সোধা
- `sha(input, len = 12, enc = 'base64url')`: সংকুচিত SHA-256 সাৰাংশ গণনা কৰে
- `csvSplit(li)`: কমা-বিভাজিত আৰু ডুপ্লিকেট/খালী মানবিহীন পেৰামিটাৰ তালিকা বিভাজন কৰে
- `pkgVerRead(dir, fallback = '0.1.0')`: লক্ষ্য ডাইৰেক্টৰীত `package.json`-ৰ সংস্কৰণ নম্বৰ পঢ়ে

### compileNt

`@webc.site/compile/nt.js`-ৰ পৰা প্ৰৱেশ কৰা হয়, নিৰ্দেশিত ফোল্ডাৰৰ তলৰ `i18n/<ভাষা>/_.nt` প্ৰৱেশ স্ক্যান কৰি [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) আৰু [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) ৰ জৰিয়তে ভাষা-পেকেজলৈ সংকলন কৰে:

- `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }` কনফিগাৰেচন গ্ৰহণ কৰে
- ডিফল্টভাৱে ESM এৰে আৰু এৰো ফাংচন মডিউল ৰপ্তানি কৰে; প্ৰয়োজন অনুসৰি ন্যূনতম HTML এস্কেপিং অন্তৰ্ভুক্ত কৰে; প্ৰতিটো `manifest` এণ্ট্ৰিত একে সময়তে `lang_li`-ও ৰেকৰ্ড কৰে
- ডেভেলপমেণ্ট অৱস্থা বা `demo_only` মোডত `<comp_key>/<lang>.js` অনুসৰি পৃথক কম্পোনেণ্ট/ডেমো পেকেজ ৰপ্তানি কৰে; প্ৰডাকচন অৱস্থাত ভাষা অনুসৰি মূল কম্পোনেণ্টসমূহ সংকলন কৰে আৰু SHA-256-ৰ প্ৰথম 12 অক্ষৰৰ base64url-ক ফাইলনাম হিচাপে ব্যৱহাৰ কৰে; অনুপস্থিত এণ্ট্ৰি স্বয়ংক্ৰিয়ভাৱে মূল ভাষাৰ ফলব্যৱহাৰে পূৰণ কৰি `diag_li`-ত নথিভুক্ত কৰে
- `{ manifest, asset_li, diag_li }` উত্সৰণ কৰে

### checkNt

`@webc.site/compile/nt.js`-ৰ পৰা প্ৰৱেশ কৰা হয়, স্টেটিক গঠন আৰু ব্যাকৰণ পূৰ-পৰীক্ষা পালন কৰে:

- কনফিগাৰেশ্যন `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }` গ্ৰহণ কৰে
- প্ৰতিটো ভাষা-ফোল্ডাৰৰ ভিতৰত অধিকতম এটা `_.nt` ফাইল থাকিব লাগে, কিৰ নাম চিহ্ন-নিয়ম মানি চলা আৰু মান কেৱল স্ট্ৰিং বা স্ট্ৰিং এৰে-এ হ'ব লাগে, আৰু [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) ভৰিয়বল স্লটৰ সঠিকতা পৰীক্ষা কৰা হয়

### নিৰ্ভৰশীলতা স্কেন আৰু পৰীক্ষা

`@webc.site/compile/deps.js`-ৰ পৰা আমদানি কৰা হয়:

- `importScan(code, file_path = 'input.js')`: স্থিৰ `import` আৰু লিটেৰেল ডাইনামিক `import()` পাৰ্স কৰি `{ rel_li, pkg_li }` ঘূৰাই দিয়ে; স্বয়ংক্ৰিয়ভাৱে ডুপ্লিকেট আঁতৰায় আৰু `node:` তথা `bun:` বিল্ট-ইন প্ৰট'কল ফিল্টাৰ কৰে
- `bareImportFind(out_dir, skip_name = '')`: বिल्্ড আউটপুটৰ `.js` ফাইলসমূহ পুনৰাবৃত্তিমূলকভাৱে স্কেন কৰি, নগ্ন npm পেকেজ ইম্প'ৰ্ট এতিয়াও থকা প্ৰথম `[rel, pkg_li]` ঘূৰাই দিয়ে (সকলো আঁতৰি গ'লে `null` ঘূৰায়)

### ত্ৰুটি-কোড আৰু ধ্ৰুৱক

`@webc.site/compile/const.js`-ৰ পৰা প্ৰৱেশ কৰা হয়:

- সংখ্যাগত ত্ৰুটি-কোড: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- মোড কনষ্টেণ্ট: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`
