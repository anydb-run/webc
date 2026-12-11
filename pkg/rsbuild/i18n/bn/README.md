# @webc.site/rsbuild

ওয়েবসি-অভিমুখী [Rsbuild](https://rsbuild.dev/) কম্পাইলেশন প্লাগইন, স্টাইল চেকার এবং কমন বুটস্ট্র্যাপ জেনারেটর।

Stylus কম্পাইলেশন ও ক্রস-কম্পোনেন্ট স্টাইল বাধ্যতামূলক পরীক্ষা মাউন্ট করার, কম্পোনেন্ট/ডেমো সীমা অনুযায়ী `$i18n` ম্যাক্রো পুনর্লিখন করার, ডেভেলপমেন্ট পর্যায়ে চাহিদামতো ভাষা প্যাকেজ ও SSE হট রিফ্রেশ ইন্টারফেস সরবরাহ করার এবং রানটাইম পাথ ম্যাপিং ও বুটস্ট্র্যাপ কোড তৈরি করার দায়িত্বে নিয়োজিত।

## ব্যবহার

ডেমো [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) থেকে নেওয়া:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// WebC Stylus এবং `$i18n` কম্পাইলেশন প্লাগইনসহ কনফিগারেশন তৈরি করুন
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// কম্পোনেন্ট স্টাইল নিয়ম যাচাই ( _.styl-এ ক্রস-কম্পোনেন্ট @import নিষিদ্ধ)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## ইন্টারফেস

### rsbuildConf

`rsbuildConf(opts)` সম্পূর্ণ Rsbuild কনফিগারেশন অবজেক্ট তৈরি করে:

- সাধারণ অপশন: `cwd`, `entry`, `out_dir` (ডিফল্ট `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- আউটপুট ও পেজ অপশন: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` এবং ইভেন্ট-স্ট্রিম পাথ `I18N_WATCH_PATH` (`'/_i18n_watch'`) ও সহায়ক ফাংশন `compDirFind`, `devLangLoad` ডিফল্ট এন্ট্রি থেকে এক্সপোর্ট করা হয়:

- `.styl` রূপান্তরের আগে `stylCheck` চালানো হয়
- `$i18n`-সমৃদ্ধ `.js` মডিউল রূপান্তরের সময় উপরের দিকে সবচেয়ে কাছের `i18n/<from_lang>/_.nt` খুঁজে নেওয়া হয় (এবং `demo/` ডিরেক্টরির সীমায় স্বয়ংক্রিয়ভাবে থামিয়ে দেওয়া হয়, ডেমো ফাইলের সীমা লঙ্ঘন করে কম্পোনেন্টের নিজস্ব টার্ম ভুলভাবে ব্যবহারের ঝুঁকি কমাতে)
- প্রোডাকশন মোডে মূল প্যাকেজের টার্মগুলো `manifest`-এর মাধ্যমে `i18nReg`-এ কম্পাইল হয়, ডেমো প্যাকেজের টার্মগুলো `demo_manifest`-এর মাধ্যমে `i18nComp`-এ কম্পাইল হয়; ডেভেলপমেন্ট সার্ভারে `/_i18n/<comp_key>/<lang>.js` চাহিদামতো কম্পাইলেশন ইন্টারফেস এবং `.nt` ফাইল পর্যবেক্ষণের SSE পুশ অন্তর্নির্মিতভাবে থাকে

### boot এবং runtimeMapBuild

`@webc.site/rsbuild/boot.js` থেকে ইম্পোর্ট করুন:

- `runtimeMapBuild()`：`@webc.site/i18n` ও অন্তর্নিহিত CSS ইনজেক্টরের প্রকৃত পাথ বিশ্লেষণ করে, সমন্বিতভাবে Rsbuild `alias` ও `dl` বিল্ডের জন্য `dl_map` ফেরত দেয়
- `i18nBootCode(opts)`: শেয়ার্ড `langConf` এবং `/_i18n_watch` ডেভেলপমেন্ট লিসেনিং বুটস্ট্র্যাপ কোড তৈরি করে

### stylCheck এবং stylCompile

`@webc.site/rsbuild/stylCheck.js` থেকে ইমপোর্ট করা হয়:

- `stylCheck(code, file_path)`: সব `/_.styl` দিয়ে শেষ হওয়া ফাইলে `@import` রুলের উপস্থিতি পরীক্ষা করে; ক্রস-কম্পোনেন্ট রেফারেন্স পাওয়া গেলে স্ট্রাকচার্ড এরর থ্রো করে এবং `_.js`-এ ইমপোর্ট করার নির্দেশ দেয়
- `stylCompile(code, file_path, compress = false)`: প্রথমে `stylCheck` চালানো হয়, এরপর [Stylus](https://stylus-lang.com/) ব্যবহার করে সম্পূর্ণ CSS স্ট্রিংয়ে কম্পাইল করা হয়
