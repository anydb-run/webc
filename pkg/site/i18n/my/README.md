# ဆိုက်တည်ဆောက်မှု API

ဆိုက်ချိန်ညှိမှု၊ Markdown စာရွက်စာတမ်း၊ ကောမ္ပူနန့်ပြသမှုနှင့် အများသုံးအရင်းအမြစ်များကို တပ်ဆင်နိုင်သော စတက်တစ်ဆိုက်အဖြစ် တည်ဆောက်ပေးပြီး လိုအပ်သလို ချိတ်ဆက်နိုင်သော အင်တာရက်ထ်အိုင်လန်းများ၊ ဘာသာစကားပါကစ်များ၊ ဆိုက်မြေပုံနှင့် အိုင်ကွန်များကိုလည်း ထုတ်ပေးသည်။ `page`၊ `app` နှင့် `s3` မုဒ်သုံးမျိုးကို ပံ့ပိုးသည်။

`@webc.site/site` မှ `init` ကို import ပြီး ပရောဂျက်အမြစ်ဒါယာရီကို ဖြေပေးပါ။ `init(cwd)` ကို ခေါ်ဆိုတိုင်း သီးခြားတာဝန်တစ်ခုကို ဖန်တီးသည်။ လိုအပ်သလို `setXxx` များကို ခေါ်ဆိုပြီးနောက် `await job.build()` ကို အသက်ထွင်းပါ။ မူလအားဖြင့် `site/site.nt` ကို ဖတ်ပြီး တည်ဆောက်မှုမုဒ်မှာ `page` ဖြစ်သည်။ ချိန်ညှိမှုနည်းလမ်းအားလုံးသည် လက်ရှိတာဝန်ကို ပြန်ပေးသဖြင့် စတရင်ဖိုင်ခေါ်ဆိုမှုများလုပ်နိုင်သည်။

## အသုံးပြုနည်း

ပြသချက်မှာ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js) မှ ရယူထားသည်-

```js
import { init } from '@webc.site/site'

// စတက်တစ်စာမျက်နှာထုတ်လုပ်မှုကို တည်ဆောက်သည်၊ ဘာသာပြန်နှင့် သမိုင်းရေးသွင်းမှု မလုပ်သည်
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## တာဝန်နည်းလမ်းများ

### ဝင်ရိုးနှင့် တည်ဆောက်မုဒ်

- `init(cwd = process.cwd())` သည် သီးခြားတည်ဆောက်မှုတာဝန်တစ်ခုကို ဖန်တီးသည်။
- `setConf(path)` သည် ဆိုက်ချိန်ညှိမှုဖိုင်ကို သတ်မှတ်ပေးသည်၊ မဖော်ပြပါက `site/site.nt` ကို ဖတ်သည်။
- `setSiteDir(dir)` သည် ဆိုက်ဒါယာရီကို သတ်မှတ်ပေးသည်၊ မူလတန်ဖိုးမှာ `site` ဖြစ်သည်။
- `setUiDir(dir)` သည် ကောမ္ပူနန့်ဒါယာရီကို သတ်မှတ်ပေးသည်၊ မဖော်ပြပါက ချိန်ညှိမှုထဲရှိ `ui_dir` သို့မဟုတ် `ui` ကို အသုံးပြုသည်။
- `setFromLang(lang)` သည် မူလဘာသာစကားကို သတ်မှတ်ပေးသည်၊ မဖော်ပြပါက ချိန်ညှိမှုထဲရှိ `from` သို့မဟုတ် `zh` ကို အသုံးပြုသည်။
- `setMode(mode)` သည် `page`၊ `app` သို့မဟုတ် `s3` ကို ရွေးချယ်ပေးသည်၊ မူလတန်ဖိုးမှာ `page` ဖြစ်သည်။
- `setOut(dir)` သည် ထုတ်လုပ်မှုအမြစ်ဒါယာရီကို သတ်မှတ်ပေးသည်၊ မဖော်ပြပါက ချိန်ညှိမှုထဲရှိ `out` ကို အသုံးပြုသည်၊ လက်တွေ့ထုတ်လုပ်မှုမှာ `<out>/<mode>` တွင် တည်ရှိပြီး `s3` အတွက်မူ ၎င်း၏အောက်ရှိ `www` တွင်လည်း တည်ရှိသည်။ တည်ဆောက်မှုက လက်ရှိမုဒ်၏ ထုတ်လုပ်မှုဒါယာရီကို သန့်စင်ပေးသည်။
- `setCacheDir(dir)` သည် ကက်ရှ်အမြစ်ဒါယာရီကို သတ်မှတ်ပေးသည်၊ မူလတန်ဖိုးမှာ `.cache/webc-site` ဖြစ်သည်။
- `setExt(ext)` သည် စာမျက်နှာရိုုက်ဒ်အဆက်သတ်ကို သတ်မှတ်ပေးသည်၊ မူလတန်ဖိုးမှာ ဗလာစာလုံးပန်းဖြစ်ပြီး `app` မုဒ်တွင်မူ အဆက်သတ်ကို လုံးဝမထည့်ပါ။
- `setImportmap(enable = true)` သည် ချိန်ညှိမှုထဲရှိ import မြေပုံကို အသုံးပြုမမပြု ထိန်းချုပ်ပေးသည်၊ မူလအားဖြင့် ဖွင့်ထားသည်။
- `setExtensionless(enable)` သည် စတက်တစ်အရင်းအမြစ်အဆက်သတ်ကို ချန်မချန် ထိန်းချုပ်ပေးသည်၊ မဖော်ပြပါက ချိန်ညှိမှုထဲရှိ တန်ဖိုးကို အသုံးပြုသည်၊ `s3` တွင်မူ မူလအားဖြင့် ချန်ထားသည်။
- `setTran(enable)` သည် တည်ဆောက်မှုမတိုင်မီ ဘာသာပြန် callback ကို ခေါ်ဆိုမမပြု ထိန်းချုပ်ပေးသည်၊ မဖော်ပြပါက ချိန်ညှိမှုထဲရှိ `tran` ကို အသုံးပြုသည်။
- `setWriteHistory(enable = true)` သည် စာမျက်နှာသမိုင်းကို ရေးသွင်းမမပြု ထိန်းချုပ်ပေးသည်၊ ပိတ်ထားပါက ရှိပြီးသား သမိုင်းများကိုသာ ဖတ်သည်။

### စတက်တစ်အရင်းအမြစ်များ

- `setCdnOut(dir)` သည် အရင်းအမြစ်ထုတ်လုပ်မှုဒါယာရီကို သတ်မှတ်ပေးသည်။
- `setCdnPrefix(prefix)` သည် အရင်းအမြစ်လိပ်စာ၏ အရှေ့ပိုင်း prefix ကို သတ်မှတ်ပေးပြီး နောက်ဆုံးတွင် / ကို အလိုအလျောက် ထည့်ပေးသည်။
- `setSuffix(suffix)` သည် စုစုပေါင်းအဆက်သတ်ကို သတ်မှတ်ပေးသည်၊ `setJsSuffix`၊ `setCssSuffix`၊ `setJsonSuffix`၊ `setWoff2Suffix`၊ `setSvgSuffix`၊ `setPngSuffix` နှင့် `setBinSuffix` တို့က အသီးသီးသတ်မှတ်ထားသော အရင်းအမြစ်အမျိုးအစားများကို သီးခြားဖုံးသိမ်းနိုင်သည်။
- `setEmit(emit)` သည် အရင်းအမြစ်ရေးသွင်းပုံကို ကိုယ်ပိုင်သတ်မှတ်နိုင်သည်။ `emit(buf, kind, ext, hash)` သည် အရင်းအမြစ်အကြောင်းအရာ၊ အမျိုးအစားကုဒ်၊ အဆက်သတ်နှင့် အကြောင်းအရာ hash တို့ကို လက်ခံပြီး အရင်းအမြစ် key ကို ပြန်ပေးသည်။ မဖော်ပြပါက အရင်းအမြစ်ဒါယာရီထဲသို့ ရေးသွင်းသည်၊ `s3` မုဒ်တွင်မူ `upload(key, buf, mime)` ကိုလည်း ခေါ်ဆိုသည်။
- `setConcurrency(n = 16)` သည် အရင်းအမြစ်များကို တစ်ပြိုင်နက်ရေးသွင်းနိုင်သည့် အရေအတွက်ကို သတ်မှတ်ပေးသည်။

### ကြိုတင်ကြည့်ရှုမှုနှင့် callback များ

- `setPreview(enable)` သည် တည်ဆောက်မှုပြီးနောက် ဒေသတစ်ခုတွင် ကြိုတင်ကြည့်ရှုမှုဝန်ဆောင်မှုကို စတင်ပေးသည်။
- `setHost(host)` နှင့် `setPort(port)` တို့သည် ကြိုတင်ကြည့်ရှုမှု နားထောင်လိပ်စာနှင့် ပေါက်တိုကို သတ်မှတ်ပေးသည်၊ မဖော်ပြပါက ချိန်ညှိမှုထဲရှိ `preview.host` နှင့် `preview.port` တို့ကို အသုံးပြုသည်။
- `setTranslate(translate)` သည် ဘာသာပြန်ဖန်ရှင်ကို မှတ်ပုံတင်ပေးသည်။ ဘာသာပြန်ကို ဖွင့်ထားပါက တည်ဆောက်မှုမတိုင်မီ `translate(conf)` ကို ခေါ်ဆိုသည်။
- `setPublish(publish)` သည် ကောမ္ပူနန့်ထုတ်ဝေဖန်ရှင်ကို မှတ်ပုံတင်ပေးသည်။ `page` မုဒ်တွင် `publish(conf, cacheDir, version)` ကို ခေါ်ဆိုသည်။

## တည်ဆောက်မှုရလဒ်

`await job.build()` သည် ယခုတည်ဆောက်မှု၏ အနှစ်ချုပ်ကို ပြန်ပေးသည်-

- `mode`：လက်ရှိတည်ဆောက်မှုမုဒ်။
- `out_dir` နှင့် `cdn_out_dir`：ဆိုက်အမြစ်ဒါယာရီနှင့် စတက်တစ်အရင်းအမြစ်ဒါယာရီတို့၏ လုံးဝလမ်းကြောင်း။
- `comp_li`：တည်ဆောက်မှုတွင် ပါဝင်သော ကောမ္ပူနန့်အမည်စာရင်း။
- `lang_li`：တည်ဆောက်ထားသော ဘာသာစကားစာရင်း။
- `route_li`：စာမျက်နှာထုတ်လုပ်မှုလမ်းကြောင်းစာရင်း၊ ဘာသာစကားအရှေ့ပိုင်းများကို ချန်ထားသည်။
- `lang_hash_li`：ဘာသာစကားတစ်ခုချင်းစီအတွက် `[i18n_hash, data_hash]` အရင်းအမြစ် hash စာရင်း။
- `pfx_li`：`[asset, data, i18n, font]` အမျိုးအစားလေးမျိုး၏ အရင်းအမြစ်အရှေ့ပိုင်းများ။
- `font_math_key`：ဖော်မြူလာပါသော စာမျက်နှာများအတွက် သုံးသည့် သင်္ချာဖောင့်လိပ်စာ၊ ဖော်မြူလာမပါပါက ဗလာစာလုံးပန်းဖြစ်သည်။
- `emit_cnt` နှင့် `dedup_cnt`：ရေးသွင်းထားသော အရင်းအမြစ်အရေအတွက်နှင့် ထပ်ခါထပ်ခါကို ဖယ်ရှားပြီးနောက် ကျန်သော အရေအတွက်။
- `page_count`：စံတရားစာမျက်နှာအရေအတွက်၊ ဘာသာစကားပုံတူများနှင့် ပြန်လည်လမ်းကြောင်းပြောင်းစာမျက်နှာများကို မပါဝင်ပါ။
- `any_math`：သင်္ချာဖောင့်တင်ရန် လိုအပ်သော စာမျက်နှာများ ရှိမရှိ။
- `favicon_generated`：ယခုတည်ဆောက်မှုတွင် ဆိုက်အိုင်ကွန်ကို ပြန်လည်ဖန်တီးခဲ့ခြင်းရှိမရှိ။
- ကြိုတင်ကြည့်ရှုမှုကို ဖွင့်ထားပါက `url` နှင့် `server` တို့ကို အပိုပြန်ပေးသည်၊ `server.stop()` ဖြင့် ဝန်ဆောင်မှုကို ပိတ်နိုင်သည်။

## ဆိုက်ချိန်ညှိမှု

မူလချိန်ညှိမှုမှာ `site/site.nt` မှ ရရှိသည်။ အခြေခံဖီးလ်များ-

```nt
url: https://webc.site
name: WebC
author: WebC
from: zh
out: dist/site
ui_dir: ui
pug: pug
view: view
i18n: i18n
entry: entry
history: history.csv
public: public
publish: publish.js
tran: false
doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

not_found:
  view: http404

css:
  - https://cdn.jsdmirror.com/npm/18s@0.2.26/_.css

math:
  font: https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css

md:
  href_base: https://atomgit.com/anydb/webc/blob/main/
  dir_base: https://atomgit.com/anydb/webc/tree/main/
  img_base: https://atomgit.com/anydb/webc/raw/main/
  ext_blank: true

favicon:
  src: logo.svg
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` သည် ဆိုက်အမြစ်လိပ်စာဖြစ်ပြီး `name`၊ `author` တို့သည် စာမျက်နှာမက်တာအချက်အလက်များအတွက် သုံးသည်။
- `from`၊ `out`၊ `ui_dir`၊ `ext` တို့သည် တည်ဆောက်မှုအတွက် မူလတန်ဖိုးများကို ပေးပြီး တာဝန်နည်းလမ်းများဖြင့် ပြန်လည်သတ်မှတ်နိုင်သည်။
- `pug`၊ `view`၊ `i18n`၊ `entry`၊ `history`၊ `public` တို့သည် ဆိုက်ဒါယာရီ သို့မဟုတ် ပရောဂျက်အမြစ်ဒါယာရီနှင့် နှိုင်းယှဉ်သော နေရာများဖြစ်သည်။
- `doc_comp` သည် Markdown စာရွက်စာတမ်းများတွင် သုံးမည့် ကောမ္ပူနန့်များကို သတ်မှတ်ပေးသည်၊ မူလတန်ဖိုးမှာ `Code`၊ `H1`၊ `Md`၊ `O` တို့ဖြစ်သည်။
- `css` သည် ကမ္ဘာလုံးဆိုင်ရာ စတိုင်လစ်ရှီ့အစဉ်စာရင်းဖြစ်ပြီး `app` မုဒ်တွင်မူ ချက်ချင်းပယ်ဖျက်သည်။
- `math.font` သည် ဖော်မြူလာပါဝင်သော စာမျက်နှာများတွင် load ချသည့် font stylesheet ဖြစ်ပြီး၊ `md` သည် document link၊ table of contents နှင့် image ၏ base address များနှင့် external link များကို new window တွင် ဖွင့်ရန် behavior ကို control လုပ်ပါ။
- `favicon` သည် site icon source file၊ background color၊ padding၊ name နှင့် theme color ကို control လုပ်ပြီး၊ `app` mode တွင် icon မဖွဲ့စည်းပါ။
- `preview.host` နှင့် `preview.port` သည် preview service ၏ default value များဖြစ်ပါသည်။
- `not_found.view` သည် 404 page view ကို designate လုပ်ပြီး၊ မပါဝင်ပါက `pug/404.pug` ရှိမရှိ check လုပ်ပါ။

### Target Configuration နှင့် Publishing

`page`၊ `app`၊ `s3` section များသည် တစ်ခုချင်း mode ၏ configuration ကို override လုပ်ပြီး၊ `publish` ကြည့်သည့် JS module ၏ default export သည် `{ page, app, s3 }` object ဖြစ်ပြီး target configuration များထဲသို့ merge လုပ်ပါ။

- `prefix` သည် static resource address prefix ကို set လုပ်ပြီး၊ `page` ၏ default မှာ `/a/` ဖြစ်ကာ၊ `s3` သည် site နှင့် မတူညီသော origin address သာ set လုပ်ရပါမည်။
- `cdn_out` သည် static resource output directory ကို set လုပ်ပြီး၊ `suffix` သည် resource suffix ကို set လုပ်ကာ၊ `ext` သည် page route extension ကို set လုပ်ပါ။
- `extensionless` သည် resource suffix ကို skip လုပ်မလုပ်ကို control လုပ်ပါ။
- `importmap` သည် external dependency mapping ကို set လုပ်ပါ။ name နှင့် address နှစ်ခုလုံး `/` နှင့် သတ်မှတ်ရမည် သို့မဟုတ် နှစ်ခုလုံး `/` ဖြင့် မသတ်မှတ်ရပါ။ `app` mode တွင် dependency များအားလုံးကို အစေ့အစာ bundle လုပ်ထားရပြီး import mapping များကို မပါဝင်ရပါ။
- `s3.upload` သည် resource key၊ content နှင့် MIME type ကို receive လုပ်ပြီး static resource များကို upload လုပ်ရန် အသုံးပြုပါသည်။ မပါဝင်ပါက local directory သာသို့ ဝင်ရောက်စေပါသည်။

### Navigation နှင့် Routing

`nav` သည် navigation item များကို define လုပ်ပြီး၊ item တစ်ခုချင်းတွင် `key`၊ `href` နှင့် optional `match` ပါဝင်ပါသည်။ `key` သည် translation key နှင့် ကိုက်ညီပြီး၊ `href` သည် target page output path ဖြစ်ကာ၊ `match` သည် လက်ရှိ item ကို highlight လုပ်မလုပ်ကို ကွဲပြားစေရန် အသုံးပြုပါသည်။

`route` သည် page source နှင့် output ကို define လုပ်ပြီး၊ item တစ်ခုချင်း၏ field များအောက်ပါအတိုင်းဖြစ်ပါသည် -

- `src` - source file template ဖြစ်ပြီး `{lang}`၊ `{name}` နှင့် `{path}` ကို support လုပ်ပါသည်။ မပါဝင်ပါက output သာပါသည့် page ဟု သတ်မှတ်ပါသည်။
- `out` - output path template ဖြစ်ပြီး `src` နှင့် တူညီသော placeholder များကို အသုံးပြုနိုင်ပါသည်။
- `view` - render view name ဖြစ်ပြီး default သည် `doc` ဖြစ်ပါသည်။
- `ignore` - ignore လုပ်ရန် file name များ သို့မဟုတ် relative path များ၏ list ဖြစ်ပါသည်။
- `rss` - `true` အဖြစ် set လုပ်ပါက default RSS ထဲတွင် ဝင်သွားပြီး၊ channel name ကိုလည်း မှတ်သားနိုင်ပါသည်။
- `back` - back target ဖြစ်ပြီး `out`၊ translation key `label` နှင့် `mode`（`all` သို့မဟုတ် `mob`）ပါဝင်ပါသည်။
- `href_base`၊ `dir_base`၊ `img_base` - document link၊ table of contents နှင့် image ၏ base address များကို override လုပ်ပါ။
- `ext_blank` - external link များကို new window တွင် ဖွင့်မဖွင့်ကို override လုပ်ပါ။

Frontmatter တွင် `publish: false` ဖြစ်သော Markdown page များကို skip လုပ်ပါမည်။ Page များကို output path အလိုက် stable sort လုပ်ပြီး၊ output တစ်ခုတည်းအတွက် initial match source တစ်ခုသာ ထားရှိပါမည်။

## Public Files

Project root directory တွင် `public/` သည် website root path နှင့် ကိုက်ညီပါသည်။ Development တွင် Rsbuild မှ file များကို တိုရို ပေးသွင်းပြီး၊ `page` နှင့် `s3` build လုပ်သည့်အခါ site root directory သို့ copy လုပ်ပါမည်။ Offline `app` တွင် file များကို မပါဝင်ပါ။

- Site icon သည် default အားဖြင့် `site/logo.svg` ကို ဖတ်ရှုပြီး၊ `favicon.src` ကို အသုံးပြု၍ site configuration file နှင့် relative path ကို designate လုပ်နိုင်ပါသည်။ Build အခါ source file ကို `public/favicon.svg` အဖြစ် မပြောင်းလဲဘဲ copy လုပ်ပြီး၊ `favicon.ico`၊ PNG နှင့် app manifest ကို generate လုပ်ပါမည်။ Browser သည် `/favicon.ico` မှ tab icon ကို ဖတ်ရှုပါသည်။
- Development server သည် icon source file ကို watch လုပ်ပါသည်။ Save လုပ်ပြီးနောက် icon များကို auto-regenerate လုပ်ပြီး page ကို refresh လုပ်ရန် notify လုပ်ပါမည်။ SVG ကို လက်ရှိ parse မနိုင်ပါက previous version icon ကို ထားရှိပြီး၊ ပြင်ဆင်ပြီးနောက် update ပြီးစေပါမည်။
- App manifest သည် 192 နှင့် 512 pixel အတွက် respectively transparent icon နှင့် croppable icon များကို provide လုပ်ပါသည်။ Croppable icon နှင့် Apple touch icon များသည် `favicon.bg` ကို background color အဖြစ် အသုံးပြုပါသည်။ `favicon.pad` သည် 64 unit canvas တွင် တစ်ဖက်ချင်း padding ကို ပြသပြီး၊ default မှာ 12 ဖြစ်ပါသည်။ Croppable icon များတွင် အနည်းဆုံး 14 ထားရှိရပြီး၊ square pattern ၏ ထောင့်လေးချောင်းလုံးလည်း [circular safe zone](https://www.w3.org/TR/appmanifest/#icon-masks) အတွင်းတွင် ဖြစ်နေစေရန် မိမိသိမ်းပါသည်။
- Icon source file များ၊ site configuration နှင့် manual မှတ်မိထားသော public file များကို commit လုပ်ပါ။ `public/` တွင် auto-generated icon များနှင့် app manifest များကို commit မလုပ်ရဘဲ၊ file name များကို project root directory တွင် `.gitignore` တွင် ကြည့်နိုင်ပါသည်။
- Initial start အခါ မရှိသေးသော `robots.txt` ကို create လုပ်ပြီး၊ ထို့နောက် manual modification များကို ထားရှိပါမည်။ Domain ပြောင်းလဲသောအခါ sitemap address ကိုလည်း sync လုပ်ပါ။
- Domain verification file များကို `public/` တွင် ချထားနိုင်ပါသည်။ Sitemap နှင့် RSS များသည် route အလိုက် generate လုပ်ပြီး၊ manual maintenance မလိုပါ။

## Auxiliary Exports

Path အလိုက် import လုပ်သည့်အခါ အောက်ပါ build auxiliary interface များလည်း expose လုပ်ပါမည် -

- `@webc.site/site/conf.js` တွင် `confLoad(options)` - parameter များတွင် `cwd`၊ `conf`၊ `site_dir`၊ `ui_dir`၊ `from_lang`၊ `out`၊ `ext`၊ `cdn_out`၊ `cdn_prefix`၊ `suffix`၊ `mode`၊ `extensionless`၊ `importmap` ပါဝင်ပြီး၊ normalized site configuration ကို return လုပ်ပါသည်။
- `@webc.site/site/dev.js` သည် default export အဖြစ် development server start function ကို ပေးစေပြီး၊ parameter များတွင် `cwd`၊ `conf`၊ `site_dir`၊ `ui_dir`၊ `from_lang`၊ `ext`၊ `cache_dir`၊ `port`၊ `host` ပါဝင်ပါသည်။
- `@webc.site/site/route.js` တွင် `routeScan(conf)` - `{ comp_li, lang_li, page_li }` ကို return လုပ်ပါသည်။
- `@webc.site/site/public.js` တွင် `publicCopy({ public_dir, out_dir, worker_file })` သည် public file များကို copy လုပ်ပြီး Service Worker ကို build လုပ်သည်၊ `faviconWatch(conf, cache_dir, reload)` သည် icon source file ကို watch လုပ်ပါသည်။
- `@webc.site/site/history.js` တွင် `historyRead(csv_path)` သည် page history ကို ဖတ်ရှုပြီး၊ `historySync(csv_path, item_li, cwd, now_iso?)` သည် history ကို merge လုပ်ပြီး write လုပ်ပါသည်။
- [Command-line tool](https://www.npmjs.com/package/@webc.site/cli) တွင် translation နှင့် component publishing callback များကို configure လုပ်ပြီးပါသဖြင့် ဖြစ်ပါသည်။
