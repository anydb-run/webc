# @webc.site/rsbuild

webc-ৰ বাবে [Rsbuild](https://rsbuild.dev/) কম্পাইলেশ্যন প্লাগইন, ষ্টাইল চেকাৰ আৰু সাধাৰণ বূট ষ্ট্ৰাং জেনাৰেটৰ।

Stylus কম্পাইলেশ্যন আৰু ক্ৰছ-কম্পোনেণ্ট ষ্টাইল সীমাবদ্ধতা পৰীক্ষা সংযুক্ত কৰিব, কম্পোনেণ্ট/ডেম' সীমা অনুসৰি `$i18n` মেক্ৰ' পুনৰলিখন কৰিব, বিকাশ-কালীন অন-ডিমান্ড ভাষা পেকেজ আৰু SSE হট-ৰিফ্ৰেশ ইণ্টাৰফেছ পৰিচয় কৰিব, আৰু ৰাণটাইম পাথ ম্যাপিং আৰু বূট কোড উৎপন্ন কৰিব।

## ব্যৱহাৰ

ডেমো [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js)-ৰ পৰা লোৱা:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// WebC Stylus আৰু $i18n কম্পাইলেশ্যন প্লাগইনসহ কনফিগাৰেশ্যন উৎপন্ন কৰক
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// কম্পোনেণ্ট ষ্টাইল নিয়ম পৰীক্ষা কৰা（`_.styl`-ত ক্ৰছ-কম্পোনেণ্ট `@import` নিষিদ্ধ）
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## ইণ্টাৰফেচ

### rsbuildConf

`rsbuildConf(opts)`-এ সম্পূৰ্ণ Rsbuild কনফিগাৰেচন অবজেক্ট তৈয়াৰ কৰে:

- সাধাৰণ বিকল্প: `cwd`, `entry`, `out_dir` (ডিফল্ট `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- আউটপুট আৰু পেজ বিকল্প: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` আৰু ইভেণ্ট ষ্ট্ৰিম পাথ `I18N_WATCH_PATH` (`'/_i18n_watch'`) আৰু সহায়ক ফ'নক্সন `compDirFind`, `devLangLoad` ডিফল্ট এণ্ট্ৰিৰ পৰা এক্সপ'ৰ্ট কৰা হৈছে:

- `.styl` ৰূপান্তৰৰ আগতে `stylCheck` চলোৱা হয়
- `$i18n` থকা `.js` module ৰূপান্তৰ কৰাৰ সময়ত, ওপৰলৈ directory tree-ত আটাইতকৈ ওচৰৰ `i18n/<from_lang>/_.nt` বিৰত্মান কৰা হয় (আৰু `demo/` directori ৰ সীমাৰ পৰা স্বয়ংক্ৰিয়ভাৱে সীমাবদ্ধ কৰা হয়, demo ফাইলে component ৰ মূল entry ভুলদংলৈ ব্যৱহাৰ নকৰাৰ নিশাচি কৰিবলৈ)
- Production mode-ত main package ৰ entry `manifest` ৰে `i18nReg` লৈ compile কৰা হয়, demo package `demo_manifest` ৰে `i18nComp` লৈ compile কৰা হয়; dev server-ত `/_i18n/<comp_key>/<lang>.js` on-demand compile API আৰু `.nt` file ৰ SSE push monitoring থাকে

### boot আৰু runtimeMapBuild

`@webc.site/rsbuild/boot.js` ৰ পৰা import কৰা হয়:

- `runtimeMapBuild()`：`@webc.site/i18n` আৰু অন্তৰ্নিহিত CSS ইনজেক্টৰৰ প্ৰকৃত পাথ বিশ্লেষণ কৰে，সমকালীনভাৱে Rsbuild-ৰ `alias` আৰু `dl` বিল্ডৰ বাবে প্ৰয়োজনীয় `dl_map` ঘূৰাই দিয়ে
- `i18nBootCode(opts)`: shared `langConf` আৰু `/_i18n_watch` dev monitoring bootstrap code তৈয়াৰ কৰে

### stylCheck আৰু stylCompile

`@webc.site/rsbuild/stylCheck.js`-ৰ পৰা ইম্প’ৰ্ট কৰা হয়:

- `stylCheck(code, file_path)`：`/_.styl`-ত শেষ হোৱা সকলো ফাইলত `@import` নিয়ম আছে নে নাই পৰীক্ষা কৰে; ক্ৰছ-কম্পোনেণ্ট ৰেফাৰেন্স পোৱা গ’লে গঠিত ত্ৰুটি উৎপন্ন কৰি `_.js`-ত ইম্প’ৰ্ট কৰিবলৈ সূচনা দিয়ে
- `stylCompile(code, file_path, compress = false)`：প্ৰথমে `stylCheck` চলাই, তাৰ পিছত [Stylus](https://stylus-lang.com/) ব্যৱহাৰ কৰি বিশুদ্ধ CSS ষ্ট্ৰিংলৈ কম্পাইল কৰে
