# ဆိုက်တည်ဆောက်မှု API

Markdown စာတမ်းများနှင့် ကော်ပိုနင့် ပြသမှုများကို ဘာသာစကားအများစု ပါဝင်သော စတက်စစ် ဆိုက် သို့မဟုတ် အော့ဖ်လိုင်း အက်ပ် အဖြစ် တည်ဆောက်သည်။ အွန်လိုင်းဆိုက်တွင် ကြိုတင် ရင်ဒါလုပ်ထားသော စာမျက်နှာများ၊ လိုအပ်ချိန်တွင် မွမ်းမံလိုက်သော အပြန်အလှန် လုပ်ဆောင်နိုင်သည့် ကော်ပိုနင့်များ၊ မော်ဒယ် ဖတ်နိုင်သော စာတမ်း ညွှန်းကိန်းနှင့် ဖိသိပ်ထားသော ဆိုက်မပ်များ ပံ့ပိုးပေးသည်။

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
- `setUiDir(dir)` ဖြင့် ကော်ပိုနင့် ဒိုင်ရက်တိုရီကို သတ်မှတ်သည်၊ ပုံမှန်တန်ဖိုးမှာ `ui` ဖြစ်သည်။
- `setFromLang(lang)` သည် မူလဘာသာစကားကို သတ်မှတ်ပေးသည်၊ မဖော်ပြပါက ချိန်ညှိမှုထဲရှိ `from` သို့မဟုတ် `zh` ကို အသုံးပြုသည်။
- `setMode(mode)` သည် `page`၊ `app` သို့မဟုတ် `s3` ကို ရွေးချယ်ပေးသည်၊ မူလတန်ဖိုးမှာ `page` ဖြစ်သည်။
- `setOut(dir)` သည် `page` နှင့် `app` ၏ ထုတ်လုပ်မှု အမြစ်ဒိုင်ရိုက်တရီကို သတ်မှတ်ပေးသည်။ တည်ဆောက်စဉ်တွင် အတူတူအဆင့်ရှိ ယာယီဒိုင်ရိုက်တရီသို့ ရေးသွင်းပြီး၊ စာမျက်နှာများ၊ အရင်းအမြစ်များနှင့် ကော်ပိုနင့်ပက်ကေ့ချ်များ အားလုံးပြီးစီးပြီးမှသာ `<out>/<mode>` ကို အစားထိုးသည်။ သီးခြားအရင်းအမြစ်ဒိုင်ရိုက်တရီများကိုလည်း အတူတူပြောင်းလဲပြီး၊ ပြောင်းလဲမှု မအောင်မြင်ပါက ယခင်အခြေအနေသို့ ပြန်လည်ပြင်ဆင်သည်။ S3 မုဒ်သည် ထုတ်လုပ်မှုဒိုင်ရိုက်တရီကို ဖန်တီးခြင်း သို့မဟုတ် ရှင်းလင်းခြင်း မပြုလုပ်ပေ။
- `setCacheDir(dir)` သည် ကက်ရှ်အမြစ်ဒါယာရီကို သတ်မှတ်ပေးသည်၊ မူလတန်ဖိုးမှာ `.cache/webc-site` ဖြစ်သည်။
- `setImportmap(enable = true)` သည် ချိန်ညှိမှုထဲရှိ import မြေပုံကို အသုံးပြုမမပြု ထိန်းချုပ်ပေးသည်၊ မူလအားဖြင့် ဖွင့်ထားသည်။
- `setExtensionless(enable)` သည် စတက်တစ်အရင်းအမြစ်အဆက်သတ်ကို ချန်မချန် ထိန်းချုပ်ပေးသည်၊ မဖော်ပြပါက ချိန်ညှိမှုထဲရှိ တန်ဖိုးကို အသုံးပြုသည်၊ `s3` တွင်မူ မူလအားဖြင့် ချန်ထားသည်။
- `setTran(enable)` သည် build မတိုင်မီ translation callback ကို ချိတ်ဆက်မည်ကို control ပေးသည်။ S3 mode တွင် translation ကို default ဖြင့် skip ပေးပြီး၊ အခြား mode တွင် config ထဲမှ `tran` ကို ဖတ်သည်။
- `setWriteHistory(enable = true)` သည် page history ကို write မည်ကို control ပေးသည်။ S3 mode တွင် history ကို အမြဲ read-only ဖြင့် ဖတ်သည်။

### စတက်တစ်အရင်းအမြစ်များ

- `setCdnOut(dir)` သည် local build ၏ asset output directory ကို သတ်မှတ်ပေးသည်။
- `setCdnPrefix(prefix)` သည် အရင်းအမြစ်လိပ်စာ၏ အရှေ့ပိုင်း prefix ကို သတ်မှတ်ပေးပြီး နောက်ဆုံးတွင် / ကို အလိုအလျောက် ထည့်ပေးသည်။
- `setSuffix(suffix)` သည် စုစုပေါင်းအဆက်သတ်ကို သတ်မှတ်ပေးသည်၊ `setJsSuffix`၊ `setCssSuffix`၊ `setJsonSuffix`၊ `setWoff2Suffix`၊ `setSvgSuffix`၊ `setPngSuffix` နှင့် `setBinSuffix` တို့က အသီးသီးသတ်မှတ်ထားသော အရင်းအမြစ်အမျိုးအစားများကို သီးခြားဖုံးသိမ်းနိုင်သည်။
- `setEmit(emit)` သည် static asset write ကို custom ပေးနိုင်သည်။ callback သည် `(buf, kind, ext, hash)` ကို receive လုပ်ပြီး asset key ကို return ပေးသည်။ Markdown key တွင် `.md` suffix ကို ထိန်းသိမ်းထားရမည်။
- `setS3Hooks(false)` သည် ပြင်ပ ထုတ်ဝေသူ (publisher) ကို အရာဝတ္ထုအုပ်စုနှစ်ခုကို လက်ခံယူစေပြီး ချိန်ညှိချက်တွင်ပါဝင်သော ထုတ်ဝေမှု callback များကို ဖြတ်ကျော်စေသည်။
- `setConcurrency(n = 16)` သည် ကိုယ်ပိုင် resource များ၏ write callback တွင် တစ်ပြိုင်နက် ဆောင်ရွက်နိုင်သော အရေအတွက်ကို ကန့်သတ်သည်။ ထဲထဲက memory နှင့် disk write များကိုမူ တိုက်ရိုက် ဆောင်ရွက်သည်။

### ကြိုတင်ကြည့်ရှုမှုနှင့် callback များ

- `setPreview(enable)` သည် တည်ဆောက်မှုပြီးနောက် ဒေသတစ်ခုတွင် ကြိုတင်ကြည့်ရှုမှုဝန်ဆောင်မှုကို စတင်ပေးသည်။
- `setHost(host)` နှင့် `setPort(port)` တို့သည် ကြိုတင်ကြည့်ရှုမှု နားထောင်လိပ်စာနှင့် ပေါက်တိုကို သတ်မှတ်ပေးသည်၊ မဖော်ပြပါက ချိန်ညှိမှုထဲရှိ `preview.host` နှင့် `preview.port` တို့ကို အသုံးပြုသည်။
- `setTranslate(translate)` သည် ဘာသာပြန်ဖန်ရှင်ကို မှတ်ပုံတင်ပေးသည်။ ဘာသာပြန်ကို ဖွင့်ထားပါက တည်ဆောက်မှုမတိုင်မီ `translate(conf)` ကို ခေါ်ဆိုသည်။
- `setPublish(publish)` သည် ကော်ပိုနင့်ထုတ်ဝေမှု ဖန်ရှင်ကို မှတ်ပုံတင်ပေးသည်။ `page` တွင် ကော်ပိုနင့်မြင်ကွင်းကို အသုံးပြုထားပြီး တရားဝင်ကော်ပိုနင့်များ ရှိသည့်အခါသာ `publish(conf, comp_li, version, dict_map)` ကို ခေါ်ဆိုသည်။ ယခုလုပ်ငန်း၏ `conf.out_dir` သို့ ရေးသွင်းပေးပါ။ `dict_map` သည် ကော်ပိုနင့်ဒိုင်ရိုက်တရီအလိုက် ဖြေရှင်းပြီးသား စကားလုံးအဘိဓာန်များကို ပံ့ပိုးပေးထားသည်။

## ပြင်ပထုတ်ဝေမှု

`@webc.site/site` မှ `release` ကို တင်သွင်းပါ။ `const [url, compile] = release(cwd)` ဖြင့် ဆိုက် URL ကို ဖတ်ပြီး အရင်းအမြစ် domain ကို ကိုက်ညီပါက `await compile(cdn_prefix, progress)` ကို ခေါ်ပါ။ ရွေးချယ်နိုင်သော `progress` သည် stage နာမည်နှင့် အရေအတွက်ကို လက်ခံသည်။

အဆင့်နှစ်ဆင့်သည် တစ်ကြိမ်တည်းဖတ်ရှုထားသော `site.nt` ကို အတူတကွ အသုံးပြုသည်။ Builder သည် `[assets, pages, lang_li]` ကို ပြန်ပေးပြီး ခေါ်ဆိုသူဘက်က upload လုပ်ရမည်ဖြစ်ကာ ဆိုက်၏ publish callback ကို လွတ်ရှားထားသည်။

## တည်ဆောက်မှုရလဒ်

Route၊ demo နှင့် dictionary တို့သည် publish scope ကို အတူတကွ အသုံးပြုသည်။ Display site မှာ official component များနှင့် site entry မှ စစ်ဆေးပြီး business site မှာ site reference တစ်လျှောက်သာ component များကို စုဆောင်းသည်။ Draft ကို တိုက်ရိုက် သို့မဟုတ် တစ်ဆင့် reference လုပ်ပါက dependency chain ကို အစီရင်ခံမည်။ Server-side rendering နှင့် component distribution သည် dictionary အစုတစ်ခုတည်းကို ပြန်လည်အသုံးပြုသည်။ Production build သည် bundler သို့ entry source code ကို တိုက်ရိုက်ပေးပြီး entry dependency graph မှ script နှင့် style များကို ဖတ်ရှုသည်။ Dev server နှင့် `webc gen` တို့သာ `site/.gen` သို့ ရေးသွင်းသည်။

`page` နှင့် `s3` တို့သည် icon၊ static file နှင့် service worker script ၏ ဖန်တီးမှု process ကို အတူတကွ အသုံးပြုသည်။ Static file များကို config ထဲရှိ style များနှင့်အတူ စစ်ဆေးပြီး draft resource သို့ ရည်ညွှန်းသော symlink များသည် build ကို ရပ်တန့်စေသည်။ Disk build သည် သာမန် static file များကို တိုက်ရိုက်ကူးယူပြီး ဖန်တီးထားသော icon များကို output directory သို့သာ ရေးသွင်းသည်။ `page` ၏ component package သည် memory ထဲရှိ download manifest နှင့် file များကို တိုက်ရိုက်အသုံးပြုသည်။ သာမန် business site များသည် component directory သို့မဟုတ် demo entry များကို မဖန်တီးပါ။ `app` သည် page data ကို ဘာသာစကားတစ်ခုချင်းစီ serialization လုပ်ပြီး bundling ပြီးနောက်မှ data ကို offline script ထဲသို့ parameter အဖြစ် ရေးသွင်းသည်။ ယင်းသည် bundler က site တစ်ခုလုံး၏ page data ကို parse လုပ်ရခြင်းကို ရှောင်ရှားစေသည်။

`await job.build()` သည် ယခုတည်ဆောက်မှု၏ အနှစ်ချုပ်ကို ပြန်ပေးသည်-

- `mode`：လက်ရှိတည်ဆောက်မှုမုဒ်။
- `page` နှင့် `app` သည် `out_dir` နှင့် `cdn_out_dir` ကို return ပေးသည်။
- S3 mode သည် `s3: [assets, pages]` ကို ပြန်ပေးသည်။ နှစ်ခုသည် အသီးသီး independent resource domain နှင့် main site တို့နှင့် ကိုက်ညီပြီး object key အလိုက် `[Buffer, MIME type, full digest?]` ကို store လုပ်သည်။ Built-in asset writer သည် publisher ပြန်လည်အသုံးပြုနိုင်ရန် full digest ကို ပေးပြီး page နှင့် custom write result များ၏ digest ကို publisher က compute လုပ်ရမည်။ Homepage key သည် `index.html` ဖြစ်ပြီး language homepage နှင့် doc key များသည် `zh`၊ `zh/doc/dev` ကဲ့သို့ ပုံစံဖြစ်ကာ type မှာ `text/html; charset=utf-8` ဖြစ်သည်။
- `comp_li`：တည်ဆောက်မှုတွင် ပါဝင်သော ကောမ္ပူနန့်အမည်စာရင်း။
- `lang_li`- သည် ဘာသာစကားမီနူးအစဉ်အလိုက် စီထားသော ဤဆိုက်၏ ဘာသာစကားစာရင်းဖြစ်သည်။
- `route_li`：စာမျက်နှာထုတ်လုပ်မှုလမ်းကြောင်းစာရင်း၊ ဘာသာစကားအရှေ့ပိုင်းများကို ချန်ထားသည်။
- `lang_hash_li`：ဘာသာစကားတစ်ခုချင်းစီအတွက် `[i18n_hash, data_hash]` အရင်းအမြစ် hash စာရင်း။
- `cdn_prefix` သည် စကရစ်များ၊ ဒေတာများ၊ စကားလုံးအဘိဓာန်များနှင့် ဖောင့်များအတွက် အတူတူအသုံးပြုသည့် အရင်းအမြစ်လိပ်စာ ရှေ့ဆက်ပိုင်းဖြစ်သည်။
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

lang:
  default: en
  order:
    - en
    - zh
out: dist/site
tran: false
li:
  github: https://github.com/anydb-run/webc
  atomgit: https://atomgit.com/anydb/webc

doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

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
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` သည် ဆိုက်အမြစ်လိပ်စာဖြစ်ပြီး `name`၊ `author` တို့သည် စာမျက်နှာမက်တာအချက်အလက်များအတွက် သုံးသည်။
- `from` ဖြင့် မူလဘာသာစကားကို သတ်မှတ်သည်။ တည်ဆောက်သူသည် ထိုဘာသာစကား၏ ဒိုင်ရက်တိုရီမှ စာမျက်နှာများကို ရှာဖွေပြီး ထုတ်ဝေမှု အခြေအနေကို ဖတ်ရှုကာ မူရင်းစာသား၏ ပြင်ဆင်ချိန်ကို မှတ်တမ်းတင်သည်။
- `lang.default` သည် လူကြည့်ရှုသူတွင် ကိုက်ညီသော ဘာသာစကား မရှိပါက အသုံးပြုမည့် ဘာသာစကားကို သတ်မှတ်သည်။ default သည် `en` ဖြစ်ပြီး၊ ဇယားဘာသာစကား စာရင်းတွင် ပါဝင်ရမည်။ ဘာသာစကား prefix မပါသော စာမျက်နှာသို့ ဝင်ရောက်ရာတွင်၊ အရင်ဆုံး သိမ်းဆည်းထားသော ရွေးချယ်မှုကို ကိုက်ညီစေ၊ ထို့နောက် browser ဘာသာစကားကို ကိုက်ညီစေ၊ နောက်ဆုံးတွင် `lang.default` ကို အသုံးပြုသည်။
- `lang.order` သည် စာရင်းစီနွက်အတိုင်း ပထမနေရာတွင် ပြသမည့် ဘာသာစကားများကို သတ်မှတ်သည်။ အထက်ပါ ဥပမာတွင် English နှင့် Simplified Chinese ကို ပထမနေရာတွင် ထားထားပြီး၊ တစ်ဘာသာစကားကို တစ်ကြိမ်သာ သတ်မှတ်နိုင်သည်။ အသိမ်းထားသော ဘာသာစကားများကို စီမင်မည်။
- အခြားဘာသာစကားများကို built-in စီနွက်အတိုင်း နှ့် custom ဘာသာစကားများကို code အလိုက်နောက်ဆုံးတွင် ထားသည်။ `lang.order` ကို ပျက်သားလိုက်လျှင်၊ ဘာသာစကားအားလုံး built-in စီနွက်အတိုင်း ဆက်သွားမည်။ ဖြစ်စက် (builder) သည် စီလီမလွယ်သော `LANG_LI` ကို တိုက်ရိုက် ထုတ်လုပ်ပေးသည်။ စီလီမခြင်းသည် `lang.default` ကို မပြောင်းလဲပါ။
- `out` ဖင့် ထုတ်လုပ်မှု၏ အဓိက ဒိုင်ရက်တိုရီကို သတ်မှတ်သည်။
- `li` ကို ရေးသားသည့်အစဉ်အလိုက် အပေါ်ဘက်တန်းရှိ ပြင်ပလင့်ခ်များကို ချိန်ညှိရန် အသုံးပြုသည်။ ကီးနာမည်များသည် အငယ်အက္ခရာဖြင့် စတင်ပြီး အငယ်အက္ခရာများ၊ ကိန်းဂဏန်းများ၊ ချိတ်ကြောင်းများနှင့် အောက်မှန်းကြောင်းများ ပါဝင်နိုင်ပြီး [LinkMenu](https://webc.site/zh/ui/LinkMenu) ၏ အိုင်ကွန်အမျိုးအစားနာမည်များနှင့် ကိုက်ညီသည်။ တန်ဖိုးမှာ ပြည့်စုံသော HTTP သို့မဟုတ် HTTPS လိပ်စာဖြစ်သည်။ ဟာသွင်းထားပါက ဝင်ရောက်နေရာကို ဖျောက်ထားမည်ဖြစ်ပြီး တစ်ခုတည်းသာရှိပါက လင့်ခ်ကို တိုက်ရိုက်ဖွင့်မည်။
- တမ်းပလိတ်၊ အဘိဓာန်၊ ဝင်ပေါက်နှင့် သမိုင်းမှတ်တမ်းတို့ကို ဆိုက်ဒိုင်ရက်တိုရီအောက်ရှိ `pug/`၊ `i18n/`၊ `entry/`၊ `history.csv` တို့တွင် အသီးသီး သိမ်းဆည်းထားသည်။
- `doc_comp` သည် Markdown စာရွက်စာတမ်းများတွင် သုံးမည့် ကောမ္ပူနန့်များကို သတ်မှတ်ပေးသည်၊ မူလတန်ဖိုးမှာ `Code`၊ `H1`၊ `Md`၊ `O` တို့ဖြစ်သည်။
- `css` သည် ကမ္ဘာလုံးဆိုင်ရာ စတိုင်လစ်ရှီ့အစဉ်စာရင်းဖြစ်ပြီး `app` မုဒ်တွင်မူ ချက်ချင်းပယ်ဖျက်သည်။
- `math.font` သည် ဖော်မြူလာပါဝင်သော စာမျက်နှာများတွင် load ချသည့် font stylesheet ဖြစ်ပြီး၊ `md` သည် document link၊ table of contents နှင့် image ၏ base address များနှင့် external link များကို new window တွင် ဖွင့်ရန် behavior ကို control လုပ်ပါ။
- `favicon` သည် site icon source file၊ background color၊ padding၊ name နှင့် theme color ကို control လုပ်ပြီး၊ `app` mode တွင် icon မဖွဲ့စည်းပါ။
- `preview.host` နှင့် `preview.port` သည် preview service ၏ default value များဖြစ်ပါသည်။
- default တွင် built-in `pug/404.pug` နှင့် `view/http404.js` များကို အသုံးပြု၍ 404 စာမျက်နှာကို render လုပ်သည်။ local တွင် `site/pug/404.pug` သို့မဟုတ် `site/view/http404.js` တွင် overwrite လုပ်နိုင်ပြီး၊ `site.nt` တွင် `not_found: false` သတ်မှတ်၍ band လုပ်နိုင်သည်။

### Target Configuration နှင့် Publishing

`page`、`app`、`s3` အပိုင်းများသည် သက်ဆိုင်ရာ မုဒ်တစ်ခုချင်း၏ setting ကို override လုပ်ပြီး၊ ဇယားဝိုင်း directory အတွင်းရှိ `publish.js` သည် `{ page, app, s3 }` object ကို default export ပေးကာ၊ သက်ဆိုင်ရာ target setting သို့ merge လုပ်သည်။

- `prefix` သည် static resource address prefix ကို set လုပ်ပြီး၊ `page` ၏ default မှာ `/a/` ဖြစ်ကာ၊ `s3` သည် site နှင့် မတူညီသော origin address သာ set လုပ်ရပါမည်။
- `cdn_out` သည် local asset directory ကို သတ်မှတ်ပေးပြီး local output မှသာ သုံးသည်။ `suffix` သည် asset suffix ကို သတ်မှတ်ပေးသည်။ Markdown တွင် `.md` ကို အမြဲ ထိန်းသိမ်းသည်။
- `extensionless` သည် resource suffix ကို skip လုပ်မလုပ်ကို control လုပ်ပါ။
- `importmap` သည် external dependency mapping ကို set လုပ်ပါ။ name နှင့် address နှစ်ခုလုံး `/` နှင့် သတ်မှတ်ရမည် သို့မဟုတ် နှစ်ခုလုံး `/` ဖြင့် မသတ်မှတ်ရပါ။ `app` mode တွင် dependency များအားလုံးကို အစေ့အစာ bundle လုပ်ထားရပြီး import mapping များကို မပါဝင်ရပါ။
- `publish.js` တွင် `s3.publish(assets, pages)` ကို ချိန်ညှိထားသည်။ Builder သည် memory အတွင်း စာရင်းအပြည့်အစုံကို စုဆောင်းပြီး ထုတ်ဝေမှု callback ပြီးဆုံးမည်ကို စောင့်ဆိုင်းသည်။ အရာဝတ္ထုအုပ်စုနှစ်ခုစလုံးတွင် path ကို key အဖြစ်နှင့် `[Buffer, MIME type]` ကို value အဖြစ် အသုံးပြုသည်။ Callback မှတ်ပုံတင်ထားခြင်းမရှိပါက build သာ ဆောင်ရွက်သည်။
- S3 သည် ဘာသာစကားအလိုက် HTML များကို ထုတ်လုပ်ပြီး compress လုပ်သည်။ မျိုးစုံဘာသာစကား link များကို sitemap ထဲသို့ ရေးသွင်းသည်။
- ပထမစာမျက်နှာ ပုံစံကို [wait.svg](../../src/svg/wait.svg) တွင် မှတ်တမ်းပြုလုပ်ထားသည်။ Build လုပ်ချိန်တွင် SVG တစ်ပုံသာ inline ပါဝင်စေပြီး `.W:before` နှင့် `.W:after` နှစ်ခုလုံး `data:` address တစ်ခုတည်းကို shared မှတ်တမ်းပြုလုပ်သဖြင့် extra image request မလိုအပ်ပါ။ ပတ်လုံးနှစ်လွပ်သည် မတူညီသော အမြန်နှုန်းဖြင့် လည်ပတ်ပြီး အတွင်းနားမှ မှိန်ကူးသော အာရုံကို ပြသသည်။ ပုံစံကို ပြင်ဆင်ပါက တွဲသုံးထားသော HTML အားလုံး ပြောင်းလဲသွားလိမ့်မည်။
- Fixed entry `/B.js` သည် ပထမဦးဆုံး import mapping ကို register လုပ်ပြီးနောက် style နှင့် module script တွေကို parallel ဖြင့် load လုပ်သည်။ Request အားလုံး ပြီးဆုံးပြီးနောက် `body` တွင်ရှိသော `W` class ကို eliminate လုပ်သည်။ System setting တွင် motion effect လျှော့ချရန် set လိုက်ပါက ပုံစံသည် ငြိမ်းသက်နေပြီး script ကို disable လိုက်ပါက static content ကို တိုက်ရိုက် display လုပ်သည်။
- ထုတ်ဝေရာတွင် အရာဝတ္ထုအမျိုးအစားအလိုက် `Content-Type` ကို သတ်မှတ်ပါ။ ပထမဦးစွာ ဟက်ရှ်အရင်းအမြစ်ကို တင်ပါ။ ပထမဆုံးချိတ်ဆက်ရာတွင် `B.js` ကို အရင်ရေးပြီးနောက် သာမန်စာမျက်နှာနှင့် အဓိကစာမျက်နှာကို ရေးပါ။ နောက်ပိုင်းထုတ်ဝေမှုများတွင် အဓိကစာမျက်နှာပြီးနောက် `B.js` ကို ပြောင်းလဲသုံးပါ။ `/B.js` အတွက် `Cache-Control: no-store` ကို သတ်မှတ်ပြီး CDN နှင့် ဆာဗာဝါးက်ထရက်များက ကက်ရှ်ကို လျစ်လျူရှုစေပါ။
- `webc site s3 --preview` သည် memory မှတစ်ဆင့် page များနှင့် static resource များကို တိုက်ရိုက် ပံ့ပိုးပေးပြီး ထုတ်ဝေမှု callback များကို ဖြတ်ကျော်သည်။ Root path ကိုယ်ပင်လွဲ၍၊ အဆုံးတွင် slash ပါသော URL များကို slash မပါသော URL သို့ 301 redirect လုပ်ကာ query parameter များကို ထိန်းသိမ်းထားသည်။

### Navigation နှင့် Routing

ဆိုက်အတွင်း ရွှေ့ပြောင်းမှုများတွင် routing အရ လိုအပ်သော sidebar ကို သတ်မှတ်ပြီး အဓိကအကြောင်းအရာနှင့် sidebar ကို တစ်ပြိုင်နက်ဖတ်ရှုသည်။ တူညီသော URL ရှိ sidebar နှင့် search တို့သည် လက်ရှိတွင် လုပ်ဆောင်နေသော request ကို အတူတကွအသုံးပြုကြပြီး နောက်ဆုံးဖတ်ရှုသူ ပြီးဆုံးသွားသည့်နောက်မှသာ request ကို ရပ်တန့်သည်။ offline application များကတော့ အတွင်းသို့ embed လုပ်ထားသော data ကို တိုက်ရိုက်ဖတ်ရှုသည်။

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

Page များကို output path အလိုက် တည်ငြိမ်စွာ အစီအစဉ်စေပြီး၊ တူညီသော output တစ်ခုအတွက် ပထမဆုံး match ဖြစ်သော source ပဲ ထားရှိသည်။

- ထုတ်ဝေစဉ်တွင် မူလစာသား၏ ခေါင်းစီးပိုင်းရှိ `publish: false` သည် သက်ဆိုင်ရာ ရူတ်များ၊ ကော်ပိုနင့်များ၊ စကားလုံးအဘိဓာန်များနှင့် ဘာသာစကားစုံအညွှန်းများကို ထုတ်ဝေမှုမှ ဖယ်ထုတ်ပေးသည်။ လူသိရှင်ကြားကော်ပိုနင့် သို့မဟုတ် ၎င်း၏သရုပ်ပြသည် မူကြမ်းကို တိုက်ရိုက် သို့မဟုတ် သွယ်ဝိုက်၍ ညွှန်းဆိုထားပါက တည်ဆောက်မှုသည် မှီခိုမှုကွင်းဆက်ကို စာရင်းပြုစုပြီး ရပ်တန့်သွားသည်။
- ထုတ်ဝေပြီးသား စာမျက်နှာ၏ ဘာသာပြန်စာသား မရှိခြင်း၊ ဟာကွက်ဖြစ်ခြင်း သို့မဟုတ် သီးခြားအနေဖြင့် မူကြမ်းဟု သတ်မှတ်ထားခြင်းတို့တွင် တည်ဆောက်မှုသည် အမှားများကို စုစည်းဖော်ပြပြီး မူလထုတ်ဝေမှုဒိုင်ရိုက်တရီကို ဆက်လက်ထိန်းသိမ်းထားသည်။ စကားလုံးအဘိဓာန်တွင် စကားလုံးများ လိုအပ်ခြင်းရှိပါကလည်း ထုတ်ဝေမှုကို တားဆီးသည်။
- Dev mode（`webc dev`）: `publish: false` သတ်မှတ်ထားသော page နှင့် component များသည် summary၊ body နှင့် demo များကို ပြသပြီး၊ card နှင့် title တွင်「မပေးသေး」tag ကို တပ်ထားမည်၊ သို့သော် `llms.txt`、`sitemap.xml` နှင့် RSS တွင် ပါဝင်ခြင်းမရှိ။ Translation နှမ်းခြင်းသည် ရှိပြီးသား language များကို ဖတ်ရှုရာတွင် သက်ရောက်မှုမရှိ၊ untranslated document သို့မဟုတ် blog language path ကို ဝင်ရောက်ပါက 404 ပြန်သော။

## ဘာသာစကား အများစု ပါဝင်သော ညွှန်းကိန်း

`site.nt` တွင် `url` ကို တရားဝင်ဆိုက်၏ အပြည့်အစုံလိပ်စာဖြစ်သည့် `https://webc.site` ကဲ့သို့ သတ်မှတ်ပါ။ `page` နှင့် `s3` နှစ်မျိုးစလုံးသည် အဓိကဆိုက်တွင် ဘာသာစကားညွှန်းကိန်းနှင့် ဆိုက်မြေပုံတို့ကို ထုတ်လွှတ်သည်။ ဖွံ့ဖြိုးရေးဆာဗာတွင် `page` ၏ လမ်းကြောင်းကို အသုံးပြုသည်။ အော့ဖ်လိုင်းအက်ပ်များတွင် `index.html` နှင့် `app.js` ကိုသာ ထုတ်လွှတ်သည်။

- `/llms.txt` တွင် ဘာသာစကားအလိုက် ညွှန်းကိန်း ဝင်ပေါက်များကို ဖော်ပြပြီး၊ ပုံမှန် ဝင်ရောက်သုံးစွဲနေသော ဘာသာစကားကို အစဉ် ပထမတွင် ထားသည်။
- `/zh/llms.txt` တွင် စာတမ်း၊ ဘလော့ဂ်နှင့် ကော်ပိုနင့် အုပ်စုများအလိုက် ခွဲထားပြီး ခေါင်းစဉ်၊ အကျဉ်းချုပ်နှင့် Markdown လိပ်စာများကို ဖော်ပြသည်။ အခြား ဘာသာစကားများတွင် `zh` ကို သက်ဆိုင်ရာ ဘာသာစကား ကုဒ်ဖြင့် အစားထိုးသည်။
- `/sitemap.xml` သည် ရှာဖွေမှု အင်ဂျင်များထံ တင်သွင်းရန် အသုံးပြုသော စုစုပေါင်း ညွှန်းကိန်းဖြစ်သည်။ ဘာသာစကား တစ်ခုစီသည် `/zh/sitemap.xml.gz` ကဲ့သို့သော ဖိုင်မှ စတင်ပြီး၊ ဝက်ဘ်လိပ်စာ 50,000 ကျော်သွားသည် သို့မဟုတ် ဖိသိပ်ဖွင့်ပြီးနောက် 50 MiB ကျော်သွားသည့်အခါ `sitemap-2.xml.gz` စသည့် အပိုင်းခွဲများကို ဆက်လက် ဖန်တီးသည်။ တင်ဆက်သည့်အခါ gzip ဖိုင်များကို မူလအတိုင်းပင် ပံ့ပိုးပေးပြီး ထပ်မံ ဖိသိပ်ခြင်းမှ ရှောင်ရှားသည်။
- sitemap record တစ်ခုစီတွင် canonical web page URL များကိုသာ index လုပ်ပြီး၊ အသုံးပြုနိုင်သော translation များနှင့် `lang.default` သို့ ဂျွန်တည့်သော `x-default` ကို စီကွက်ပြသည်။ source text တွင် history ရှိလျှင် `lastmod` ကို ရေးသည်။ translation တွင် independent modification record မရှိပါက ထို field ကို ပျက်သားသည်။

### Markdown အဓိကအကြောင်းအရာ

ရင်းမြစ်ဖိုင်ရှိသော စာမျက်နှာများကိုသာ အဓိကအကြောင်းအရာအဖြစ် ထုတ်လွှတ်သည်။ ဆောက်လုပ်ချိန်တွင် အပေါ်ပိုင်းမက်တာဒေတာများကို ဖယ်ရှားပြီး ရီပိုစစ်တရီဖိုင်များနှင့် ပုံများအတွက် `md` ၏ အခြေခံလမ်းကြောင်းကို ပြန်လည်အသုံးပြုသည်။

- `page` သည် `/zh/index.md`၊ `/zh/doc/dev.md` စသည့်ဖိုင်များကို တိုက်ရိုက်ပံ့ပိုးပေးသည်။ အဓိကအကြောင်းအရာများကို ဤလမ်းကြောင်းများဖြင့် အပြန်အလှန်ချိတ်ဆက်နိုင်သည်။
- S3 mode တွင် content ကို resource collection ထဲသို့ ထည့်သွင်းပြီး key ကို `<hash>.md` အဖြစ်၊ type ကို `text/markdown; charset=utf-8` အဖြစ် သတ်မှတ်သည်။ Builder သည် ဦးစွာ content ၏ address ကို သေချာစေပြီးနောက် ထို address ကို ညွှန်ပြသော page များနှင့် index များကို ထုတ်လုပ်သည်။
- `s3` ပုံစံတွင် အဓိကအကြောင်းအရာအတွင်းရှိ စာတမ်းအပြန်အလှန်ချိတ်ဆက်မှုများသည် သက်ဆိုင်ရာဘာသာစကား၏ ဝက်ဘ်စာမျက်နှာများကို ကိုးကားပြီး စာတမ်းနှစ်စောင်၏ ဖိုင်အမည်များ အပြန်အလှန်မှီခိုနေခြင်းမှ ရှောင်ရှားသည်။ ဝက်ဘ်စာမျက်နှာတွင် လက်ရှိဗားရှင်း၏ Markdown လိပ်စာကို ပံ့ပိုးပေးသည်။

ပထမဆုံး ပြခန်းနှင့် နောက်ပိုင်း navigation များသည် view နံပါတ်အလိုက် module loading task များကို မျှဝေသည်။ Article ပြောင်းရွှေ့သောအခါ ဖတ်ယူပြီးသား view code ကို ပြန်အသုံးပြုပြီး၊ page content နှင့် mount state တို့ကို မိမိ page က ဆက်လက် ထိန်းချုပ်သည်။ Loading မအောင်မြင်ပါက နောက်ကြိမ် navigation တွင် module ကို ပြန်လည် request လုပ်လိမ့်မည်။

ဝက်ဘ်စာမျက်နှာများသည် `rel="describedby"` ဖင့် ဘာသာစကား ညွှန်းကိန်းကို ညွှန်ပြပြီး `rel="alternate" type="text/markdown"` ဖင့် အဓိကစာတမ်းကို ညွှန်ပြသည်။ စာမျက်နှာ သို့မဟုတ် ဘာသာစကား ပြောင်းသည့်အခါ စံလိပ်စာ၊ ဘာသာစကား အပြန်အလှန် လင့်ခ်များ၊ မျှဝေမှု အကျဉ်းချုပ်နှင့် ဖွဲ့စည်းပုံ ပေးထားသော ဒေတာတို့ကို တစ်ပြိုင်နက် အပ်ဒိတ်လုပ်သည်။ 404 စာမျက်နှာကို `noindex` အဖြစ် သတ်မှတ်ထားသည်။

ပုံစံ အကြောင်း အသေးစိတ် အချက်အလက်များအတွက် [llms.txt အဆိုပြုချက်](https://llmstxt.org/)၊ [ဆိုက်မပ် ပရိုတိုကော](https://www.sitemaps.org/protocol.html) နှင့် [Google ၏ ဘာသာစကား အများစု ပါဝင်သော ဝက်ဘ်စာမျက်နှာများ ဆိုင်ရာ လမ်းညွှန်](https://developers.google.com/search/docs/specialty/international/localized-versions) တို့ကို ကိုးကားပါ။

## Public Files

project root directory ထဲရှိ `public/` သည် website root path နှင့် correspondence ရှိသည်။ development တွင် Rsbuild က file တွေကို supply ပေးပြီး၊ `page` သည် ၎င်းတို့ကို output directory သို့ copy ပေးသည်၊ S3 mode သည် ၎င်းတို့ကို main site object collection ထဲသို့ read လုပ်သည်။ offline app တွင် ဤ file တွေ မပါဝင်ပါ။

- site icon သည် site directory ထဲရှိ `logo.svg` ကို read လုပ်သည်။ local build သည် source file ကို `public/favicon.svg` အဖြစ် copy ပေးသည်။ S3 mode သည် memory ထဲတွင် အမည်တူ object ကို generate ပေးသည်။ mode နှစ်ခုလုံးတွင် `favicon.ico`၊ PNG နှင့် app manifest ကို generate ပေးသည်။ browser သည် `/favicon.ico` မှ tab icon ကို read လုပ်သည်။
- development server က routing များကို scan လုပ်သည့်အခါ မူရင်းစာသားကိုသာ ဖတ်ရှုပြီး စာမျက်နှာ၊ directory သို့မဟုတ် index ကို ဝင်ရောက်သည့်အခါမှသာ သက်ဆိုင်ရာဘာသာစကားဖြင့် ဘာသာပြန်ထားသောစာသားကို ဖတ်ရှုသည်။ ဘာသာပြန်ထားသောစာသားနှင့် ဘာသာပြန်မထားသည့်အခြေအနေတို့ကို နောက်ထပ် scan လုပ်မည့်အထိ cache ထားသည်။ release မလုပ်မီတွင်လည်း စာမျက်နှာအားလုံး၏ ဘာသာပြန်စာသားများကို ဆက်လက်စစ်ဆေးမည်။
- Development server သည် site, component နှင့် extension directory များတွင် အချိန်တိုအတွင်း သိမ်းဆည်းမှုများကို scan တစ်ကြိမ်အဖြစ် ပေါင်းစပ်သည်။ Scan များကို အစဉ်အလာအရ လုပ်ဆောင်ပြီး၊ အောင်မြင်ပါက route ပြောင်းရွှေ့သည်။ Config မှားယွင်းပါက ရှိနေသော page ကို ထားရှိပြီး၊ ဖြည့်မီ၍ ပြန်သိမ်းဆည်းလျှင် retry လုပ်နိုင်သည်။
- Development server သည် icon source file ကို watch လုပ်ပါသည်။ Save လုပ်ပြီးနောက် icon များကို auto-regenerate လုပ်ပြီး page ကို refresh လုပ်ရန် notify လုပ်ပါမည်။ SVG ကို လက်ရှိ parse မနိုင်ပါက previous version icon ကို ထားရှိပြီး၊ ပြင်ဆင်ပြီးနောက် update ပြီးစေပါမည်။
- App manifest သည် 192 နှင့် 512 pixel အတွက် respectively transparent icon နှင့် croppable icon များကို provide လုပ်ပါသည်။ Croppable icon နှင့် Apple touch icon များသည် `favicon.bg` ကို background color အဖြစ် အသုံးပြုပါသည်။ `favicon.pad` သည် 64 unit canvas တွင် တစ်ဖက်ချင်း padding ကို ပြသပြီး၊ default မှာ 12 ဖြစ်ပါသည်။ Croppable icon များတွင် အနည်းဆုံး 14 ထားရှိရပြီး၊ square pattern ၏ ထောင့်လေးချောင်းလုံးလည်း [circular safe zone](https://www.w3.org/TR/appmanifest/#icon-masks) အတွင်းတွင် ဖြစ်နေစေရန် မိမိသိမ်းပါသည်။
- Icon source file များ၊ site configuration နှင့် manual မှတ်မိထားသော public file များကို commit လုပ်ပါ။ `public/` တွင် auto-generated icon များနှင့် app manifest များကို commit မလုပ်ရဘဲ၊ file name များကို project root directory တွင် `.gitignore` တွင် ကြည့်နိုင်ပါသည်။
- Initial start အခါ မရှိသေးသော `robots.txt` ကို create လုပ်ပြီး၊ ထို့နောက် manual modification များကို ထားရှိပါမည်။ Domain ပြောင်းလဲသောအခါ sitemap address ကိုလည်း sync လုပ်ပါ။
- Domain verification file များကို `public/` တွင် ချထားနိုင်ပါသည်။ Sitemap နှင့် RSS များသည် route အလိုက် generate လုပ်ပြီး၊ manual maintenance မလိုပါ။

## Auxiliary Exports

Path အလိုက် import လုပ်သည့်အခါ အောက်ပါ build auxiliary interface များလည်း expose လုပ်ပါမည် -

- `@webc.site/site/conf.js` ၏ `confLoad(options)`-တွင် `cwd`၊ `conf`၊ `site_dir`၊ `ui_dir`၊ `from_lang`၊ `out`၊ `cdn_out`၊ `cdn_prefix`၊ `suffix`၊ `mode`၊ `extensionless`၊ `importmap` တို့ပါဝင်သောပါရာမီတာများရှိပြီး ပုံမှန်ပြုထားသောဆိုက်ဆက်ခံချက်ကို ပြန်လည်ပေးသည်။
- `@webc.site/site/dev.js` သည် ဖွံ့ဖြိုးရေးဆာဗာစတင်မှုဖန်ရှင်ကို ပုံမှန်အားဖြင့်တင်ပြပြီး `cwd`၊ `conf`၊ `site_dir`၊ `ui_dir`၊ `from_lang`၊ `cache_dir`၊ `port`၊ `host` တို့ပါဝင်သောပါရာမီတာများရှိသည်။
- `@webc.site/site/route.js` ရှိ `routeScan(conf)` သည် `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }` ကို ပြန်ပေးသည်။ မူရင်းဖိုင်ရှိသော စာမျက်နှာများသည် `page.source.text(lang)` မှတစ်ဆင့် အဓိကအကြောင်းအရာကို ဖတ်ရှုသည်။ ယခင်က `text.get(lang)` ကို ခေါ်ဆိုခဲ့သောနေရာများကို ယင်း function ဖြင့် အစားထိုးပြီး ဘာသာပြန်စာသား ရှိ/မရှိ ဆုံးဖြတ်ရာတွင် `undefined` နှင့် နှိုင်းယှဉ်သည်။
- [Command-line tool](https://www.npmjs.com/package/@webc.site/cli) တွင် translation နှင့် component publishing callback များကို configure လုပ်ပြီးပါသဖြင့် ဖြစ်ပါသည်။
