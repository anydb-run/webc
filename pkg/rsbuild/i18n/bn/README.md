# @webc.site/rsbuild

Web এবং [Lynx](https://lynxjs.org/) দুই প্ল্যাটফর্মের বিল্ডকে একীভূত করার [Rsbuild](https://rsbuild.dev/) প্লাগইন সেট এবং ডেভেলপমেন্ট সার্ভার মিডিয়াস।

Stylus কম্পাইলেশন এবং ক্রস-কম্পোনেন্ট স্টাইল সীমাবদ্ধতা পরীক্ষা, রিয়েল-টাইমে `$i18n` ম্যাক্রো রিরাইট, ডেভেলপমেন্ট পিরিয়ডের ভাষা প্যাকেজ রিকোয়েস্ট ইন্টারফেস ও ফাইল পরিবর্তনের হট রিফ্রেশ, এবং কম্পোনেন্ট ডেমো সাইট রিসোর্স ইন্ডেক্স ইন্টারফেস সরবরাহ করা।

## ব্যবহার

ডেমো [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) থেকে নেওয়া:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// ডেমো সাইট ডেভেলপমেন্ট মিডিয়াসসহ Web Rsbuild কনফিগারেশন তৈরি করে
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // SSE রিলোড চ্যানেলসহ Lynx Rsbuild কনফিগারেশন তৈরি করে
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// কম্পোনেন্ট স্টাইল নিয়ম যাচাই ( _.styl-এ ক্রস-কম্পোনেন্ট @import নিষিদ্ধ)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## ইন্টারফেস

### rsbuildConf

`await rsbuildConf(opts)` একটি সম্পূর্ণ Rsbuild কনফিগারেশন অবজেক্ট তৈরি করে:

- সাধারণ অপশন: `cwd`, `target` (`'web'` বা `'lynx'`), `entry`, `out_dir` (ডিফল্ট `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Web-এর নিজস্ব অপশন: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- `target: 'lynx'` নির্বাচন করলে [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) লোড হয়, যা `@webc.site/web`, `clip.js` এবং `scroll.js`-কে স্বয়ংক্রিয়ভাবে [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx)-এর সংশ্লিষ্ট ইমপ্লিমেন্টেশনে রিডাইরেক্ট করে এবং `all-in-one` চানকিং স্ট্র্যাটেজি কনফিগার করে

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` এবং স্থায়ী ইভেন্ট স্ট্রিম পাথ `I18N_WATCH_PATH` (`'/_i18n_watch'`) ডিফল্ট এন্ট্রিপয়েন্ট থেকে এক্সপোর্ট করা হয়:

- `.styl` রূপান্তরের আগে `stylCheck` চালানো হয়
- `$i18n` সম্বলিত `.js` মডিউল রূপান্তরের সময় উপরের দিকে কম্পোনেন্টের `i18n/<from_lang>/_.nt` শনাক্ত করে `i18nTransform` কল করা হয়
- ডেভেলপমেন্ট সার্ভারে `/_i18n/<comp_key>/<lang>.js` অনুরোধ অনুযায়ী কম্পাইলেশন ইন্টারফেস এবং `.nt` ফাইল ওয়াচ SSE পুশ অন্তর্ভুক্ত

### stylCheck এবং stylCompile

`@webc.site/rsbuild/stylCheck.js` থেকে ইমপোর্ট করা হয়:

- `stylCheck(code, file_path)`: সব `/_.styl` দিয়ে শেষ হওয়া ফাইলে `@import` রুলের উপস্থিতি পরীক্ষা করে; ক্রস-কম্পোনেন্ট রেফারেন্স পাওয়া গেলে স্ট্রাকচার্ড এরর থ্রো করে এবং `_.js`-এ ইমপোর্ট করার নির্দেশ দেয়
- `stylCompile(code, file_path, compress = false)`: প্রথমে `stylCheck` চালানো হয়, এরপর [Stylus](https://stylus-lang.com/) ব্যবহার করে সম্পূর্ণ CSS স্ট্রিংয়ে কম্পাইল করা হয়

### pluginLynxReload এবং lanIpFind

`@webc.site/rsbuild/lynxReload.js` থেকে ইমপোর্ট করা হয়:

- `pluginLynxReload()`: `RELOAD_PATH` (`'/_webc_reload'`) SSE এন্ডপয়েন্ট নিবন্ধন করে, প্রতিবার Lynx ইনক্রিমেন্টাল ত্রুটিমুক্ত কম্পাইলেশনের পর হোস্ট ক্লায়েন্টে `data: reload` পুশ করে
- `lanIpFind()`: লোকাল মেশিনের প্রথম নন-লুপব্যাক IPv4 ল্যান ইপিএড্রেস ফিরিয়ে দেয়, যাতে মোবাইল ডিভাইসে স্ক্যান বা ডিবাগিং অ্যাড্রেস ইনপুট করা যায়

### ডেমো সাইট টুল এবং প্লাগইন

`@webc.site/rsbuild/site.js` থেকে ইমপোর্ট করা হয়:

- `pluginSite({ cwd, ui_dir, from_lang })`: ডেমো সাইট ডেভেলপমেন্ট মোডে `/ls/<lang>.json` এবং `/doc/<Comp>/<lang>.md` ইন্টারসেপ্ট করে কম্পোনেন্ট তালিকা ও ডকুমেন্টেশন ডাইনামিকভাবে ফেরত দেয়
- সহায়ক এক্সপোর্ট: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
