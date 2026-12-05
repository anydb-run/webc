# @webc.site/rsbuild

Web আৰু [Lynx](https://lynxjs.org/)—দুয়ো প্ৰান্তৰ বিল্ডৰ বাবে একীকৃত [Rsbuild](https://rsbuild.dev/) প্লাগিন-সমষ্টি আৰু ডেভেলপমেণ্ট ছাৰ্ভাৰ মিডলৱেয়াৰ।

Stylus কম্পাইলেচন আৰু ক্ৰছ-কম্পোনেণ্ট ষ্টাইল নিয়ন্ত্ৰণ পৰীক্ষা মাউণ্ট কৰা, `$i18n` মেক্ৰো সময়োপযোগীভাৱে পুনৰ লিখা, ডেভেলপমেণ্ট সময়ত ভাষা-পেকেজ অনুৰোধ ইণ্টাৰফেচ আৰু ফাইল পৰিৱৰ্তনৰ হট-ৰিফ্ৰেছ প্ৰদান কৰা, লগতে কম্পোনেণ্ট ডেমো সাইটৰ ৰিছ’ৰ্ছ ইণ্ডেক্স ইণ্টাৰফেচ প্ৰদান কৰাৰ দায়িত্বত।

## ব্যৱহাৰ

ডেমো [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js)-ৰ পৰা লোৱা:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// ডেমো সাইটৰ ডেভেলপমেণ্ট মিডলৱেয়াৰযুক্ত Web Rsbuild কনফিগাৰেচন সৃষ্টি কৰা
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // SSE পুনৰ লোড চেনেলযুক্ত Lynx Rsbuild কনফিগাৰেচন সৃষ্টি কৰা
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// কম্পোনেণ্ট ষ্টাইল নিয়ম পৰীক্ষা কৰা（`_.styl`-ত ক্ৰছ-কম্পোনেণ্ট `@import` নিষিদ্ধ）
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## ইণ্টাৰফেচ

### rsbuildConf

`await rsbuildConf(opts)`-এ সম্পূৰ্ণ Rsbuild কনফিগাৰেচন অবজেক্ট সৃষ্টি কৰে:

- সাধাৰণ অপচন: `cwd`, `target`（`'web'` বা `'lynx'`）, `entry`, `out_dir`（ডিফ’ল্ট `'dist'`）, `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Web-বিশেষ অপচন: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- `target: 'lynx'` বাছনি কৰিলে [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) লোড কৰা হয়; `@webc.site/web`, `clip.js` আৰু `scroll.js`-ক স্বয়ংক্ৰিয়ভাৱে [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx)-ৰ সংশ্লিষ্ট কাৰ্যান্বয়নলৈ পুনৰ নিৰ্দেশ কৰি `all-in-one` পেকেজ-বিভাজন কৌশল কনফিগাৰ কৰা হয়

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` আৰু স্থায়ী ইভেণ্ট-ষ্ট্ৰীম পাথ `I18N_WATCH_PATH`（`'/_i18n_watch'`）ডিফ’ল্ট এণ্ট্ৰিৰ পৰা এক্সপ’ৰ্ট কৰা হয়:

- `.styl` ৰূপান্তৰৰ আগতে `stylCheck` চলোৱা হয়
- `$i18n` থকা `.js` মডিউল ৰূপান্তৰ কৰাৰ সময়ত, ওপৰৰ ফালে কম্পোনেণ্টৰ `i18n/<from_lang>/_.nt` সন্ধান কৰি `i18nTransform` কল কৰা হয়
- ডেভেলপমেণ্ট ছাৰ্ভাৰত `/_i18n/<comp_key>/<lang>.js` অন-ডিমাণ্ড কম্পাইলেচন ইণ্টাৰফেচ আৰু `.nt` ফাইল নিৰীক্ষণৰ SSE পুশ অন্তৰ্নিহিতভাৱে থাকে

### stylCheck আৰু stylCompile

`@webc.site/rsbuild/stylCheck.js`-ৰ পৰা ইম্প’ৰ্ট কৰা হয়:

- `stylCheck(code, file_path)`：`/_.styl`-ত শেষ হোৱা সকলো ফাইলত `@import` নিয়ম আছে নে নাই পৰীক্ষা কৰে; ক্ৰছ-কম্পোনেণ্ট ৰেফাৰেন্স পোৱা গ’লে গঠিত ত্ৰুটি উৎপন্ন কৰি `_.js`-ত ইম্প’ৰ্ট কৰিবলৈ সূচনা দিয়ে
- `stylCompile(code, file_path, compress = false)`：প্ৰথমে `stylCheck` চলাই, তাৰ পিছত [Stylus](https://stylus-lang.com/) ব্যৱহাৰ কৰি বিশুদ্ধ CSS ষ্ট্ৰিংলৈ কম্পাইল কৰে

### pluginLynxReload আৰু lanIpFind

`@webc.site/rsbuild/lynxReload.js`-ৰ পৰা ইম্প’ৰ্ট কৰা হয়:

- `pluginLynxReload()`：`RELOAD_PATH`（`'/_webc_reload'`）SSE এণ্ডপইণ্ট ৰেজিষ্টাৰ কৰে; Lynx-ৰ প্ৰতিটো ইনক্ৰিমেণ্টেল, ত্ৰুটিহীন কম্পাইলেচনৰ পিছত হোষ্ট ক্লায়েণ্টলৈ `data: reload` পুশ কৰে
- `lanIpFind()`：ল’কেল মেচিনৰ প্ৰথমটো নন-লুপবেক IPv4 লেন নেটৱৰ্ক ঠিকনা ঘূৰাই দিয়ে; মোবাইল ডিভাইচে QR ক’ড স্কেন কৰা বা ডিবাগ ঠিকনা ইনপুট কৰাৰ বাবে ব্যৱহাৰ কৰিব পাৰে

### ডেমো সাইট সঁজুলি আৰু প্লাগিন

`@webc.site/rsbuild/site.js`-ৰ পৰা ইম্প’ৰ্ট কৰা হয়:

- `pluginSite({ cwd, ui_dir, from_lang })`：ডেমো সাইটৰ ডেভেলপমেণ্ট মোডত `/ls/<lang>.json` আৰু `/doc/<Comp>/<lang>.md` ইণ্টাৰচেপ্ট কৰি কম্পোনেণ্ট তালিকা আৰু নথি সময়োপযোগীভাৱে ৰিটাৰ্ন কৰে
- সহায়ক এক্সপ’ৰ্ট: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
