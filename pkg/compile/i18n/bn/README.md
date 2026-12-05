# @webc.site/compile

[oxc-parser](https://www.npmjs.com/package/oxc-parser) ও [magic-string](https://www.npmjs.com/package/magic-string)-ভিত্তিক ফ্রন্টএন্ড কম্পাইল-টাইম টুল লাইব্রেরি।

তিনটি মূল কম্পাইলেশন কাজ সম্পন্ন করে: কম্পোনেন্টের ভেতরের `$i18n` কল রিরাইট করা, `.nt` অনুবাদ এন্ট্রি যাচাই করে কমপ্যাক্ট ল্যাংগুয়েজ প্যাকে প্যাক করা, এবং সোর্স কোডের আপেক্ষিক ও থার্ড-পার্টি প্যাকেজ ডিপেন্ডেন্সি স্ক্যান করা।

## ব্যবহার

[basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js) থেকে একটি প্রদর্শন:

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

// $i18n কলব্যাক ফাংশনকে প্রোডাকশন মোডের অ্যারে ইনডেক্স অ্যাক্সেসে রূপান্তর করে source map তৈরি করা
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// সোর্স কোডের আপেক্ষিক মডিউল পাথ ও থার্ড-পার্টি npm প্যাকেজের নাম নির্গত করা
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Web ESM ও Lynx JSON ল্যাংগুয়েজ প্যাক যাচাই করে পৃথকভাবে বিল্ড করা
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: হ্যালো, $[name]\n'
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

## ইন্টারফেস

### i18nTransform

`@webc.site/compile`-এর ডিফল্ট এন্ট্রি থেকে এক্সপোর্ট করা, সাইগনেচার `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- `@webc.site/i18n` থেকে `$i18n` ইম্পোর্ট ও কলকে `i18nReg` (প্রোডাকশন মোড) বা `i18nDev` (ডেভেলপমেন্ট মোড) দিয়ে প্রতিস্থাপন করা হয়
- যাচাই করা হয় যে কলব্যাক অবশ্যই অ্যারো ফাংশন হতে হবে এবং সকল প্যারামিটার বিশুদ্ধ আইডেন্টিফায়ার হতে হবে, স্কোপ চেইনের ভেতরে শেডাউ করা হয়নি এমন প্যারামিটার রেফারেন্স নিরাপদভাবে রিরাইট করা হয় (অবজেক্ট শর্টহ্যান্ড প্রপার্টি এক্সপানশন সাপোর্ট, যেমন `{ hello }` -> `{ hello: _l[0] }`)
- `{ code, map, changed }` ফেরত দেয়; `$i18n` না থাকলে `changed: false` সহ অক্ষত ফেরত দেয়

### স্ট্যান্ডঅ্যালোন কম্পোনেন্ট বাডলিং ট্রান্সফর্ম

একইভাবে `@webc.site/compile`-এর ডিফল্ট এন্ট্রি থেকে এক্সপোর্ট করা:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: `$i18n(...)` কে স্ট্যান্ডঅ্যালোন ESM রানটাইম কল `i18nComp(import.meta.url, ...)`-এ রিরাইট করে
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: প্রথম ধাপের আউটপুটে `cssLoad` ও `../` আপেক্ষিক ইম্পোর্টকে প্রকাশিত রুট ডিরেক্টরি গঠনে রিরাইট করে, কম্প্রেসড CSS ও ডিডিউপ্লিকেটেড `./svg/<hash>.js` রেফারেন্স ইনজেক্ট করে এবং `./i18n/<comp>/` রিডাইরেক্ট করে

### ফাইল পাথ টুল

`@webc.site/compile/fs.js` থেকে ইম্পোর্ট করা:

- `posNorm(path_str)`: POSIX ফরওয়ার্ড-স্ল্যাশ পাথে একরূপে রূপান্তর করে
- `realDir(path_str)`: সিম্বলিক লিংক অনুসরণের পর প্রকৃত ডিরেক্টরি পাথ নরমালাইজ করে
- `isDir(path_str)`: পাথ বিদ্যমান ও ডিরেক্টরি কি না তা নির্ণয় করে

### compileNt

`@webc.site/compile/nt.js` থেকে ইম্পোর্ট করা, নির্দিষ্ট ডিরেক্টরিতে `i18n/<ভাষা>/_.nt` এন্ট্রি স্ক্যান করে [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) ও [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) মাধ্যমে ল্যাংগুয়েজ প্যাকে কম্পাইল করে:

- কনফিগ `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }` গ্রহণ করে
- `target: 'web'` (ডিফল্ট এক্সপোর্ট ESM অ্যারে ও অ্যারো ফাংশন মডিউল আউটপুট, প্রয়োজনে মিনিমাল বিল্ট-ইন HTML এস্কেপিং) ও `target: 'lynx'` (কমপ্যাক্ট JSON ফ্র্যাগমেন্ট অ্যারে আউটপুট) সাপোর্ট করে
- ডেভ মোডে `<comp_key>/<lang>.js` অনুযায়ী একটি কম্পোনেন্ট প্যাক আউটপুট হয়; প্রোড মোডে ভাষা অনুযায়ী সকল কম্পোনেন্ট সংকলন করা হয় এবং SHA-256-এর প্রথম 12 অক্ষর base64url ফাইলনাম হিসেবে ব্যবহার করা হয়, অনুপস্থিত এন্ট্রি স্বয়ংক্রিয়ভাবে সোর্স ভাষার ফলব্যাক দিয়ে পূরণ করা হয় এবং `diag_li`-তে নথিভুক্ত করা হয়
- `{ manifest, asset_li, diag_li }` ফেরত দেয়

### checkNt

`@webc.site/compile/nt.js` থেকে ইম্পোর্ট করা, স্ট্যাটিক স্ট্রাকচার ও সিনট্যাক্স প্রি-চেক সম্পন্ন করে:

- কনফিগ `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }` গ্রহণ করে
- প্রতিটি ভাষার ডিরেক্টরিতে সর্বোচ্চ একটি `_.nt` ফাইল থাকতে হবে, কী নাম আইডেন্টিফায়ার নিয়ম মেনে চলবে এবং মান শুধুমাত্র স্ট্রিং বা স্ট্রিং অ্যারাই হতে পারে, এবং [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) ভেরিয়েবল স্লটের বৈধতা যাচাই করা হয়

### importScan

`@webc.site/compile/deps.js` থেকে ইম্পোর্ট করা, `importScan(code, file_path = 'input.js')` স্ট্যাটিক `import` ও লিটারাল ডায়নামিক `import()` পার্স করে:

- `{ rel_li, pkg_li }` ফেরত দেয়, স্বয়ংক্রিয়ভাবে ডিডিউপ্লিকেট ও `node:` ও `bun:` বিল্ট-ইন প্রোটোকল ফিল্টার করে, `webc add`-এর রিকার্সিভ কম্পোনেন্ট ডিপেন্ডেন্সি রিজলিউশন ও প্যাকেজ নাম সংগ্রহে ব্যবহৃত হয়

### এরর কোড ও কনস্ট্যান্ট

`@webc.site/compile/const.js` থেকে ইম্পোর্ট করা:

- ন্যাumerical এরর কোড: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- মোড ও টার্গেট কনস্ট্যান্ট: `MODE_DEV`, `MODE_PROD`, `TARGET_WEB`, `TARGET_LYNX`, `IDENT_RE`
