# @webc.site/rsbuild

Web နှင့် [Lynx](https://lynxjs.org/) နှစ်ဖက်စလုံးအတွက် တစ်သမတ်တည်း တည်ဆောက်ပေးသော [Rsbuild](https://rsbuild.dev/) ပလပ်အင်းစုနှင့် ဖွံ့ဖြိုးရေးဆာဗာ မီဒီယဝဲ။

Stylus ဖြင့် ဘာသာပြန်ခြင်းနှင့် ကော်ပိုနင့််များအကြား စတိုင်ကန့်သတ်ချက်များ စစ်ဆေးခြင်းတို့ကို တာဝန်ယူဆောင်ရွက်ပြီး `$i18n` မက်ခရိုများကို အချိန်နှင့်တစ်ပြေးညီ ပြန်လည်ရေးသားခြင်း၊ ဖွံ့ဖြိုးတိုးတက်ရေးကာလအတွက် ဘာသာစကားပါကက် မေတ္တာရာဆွဲခေါ်မှု အင်တာဖေ့စ်နှင့် ဖိုင်ပြောင်းလဲမှုများကို အပူပြင်းစွာ ပြန်လည်တင်ဆက်ခြင်း၊ ထို့အပြင် ကော်ပိုနင့််ပြသရာစင်တာ၏ အရင်းအမြစ်အညွှန်းအင်တာဖေ့စ်တို့ကိုလည်း ပံ့ပိုးပေးသည်။

## အသုံးပြုခြင်း

ဤပြသချက်သည် [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) မှ ရယူထားသည်：

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// ပြသဆိုက်ဖွံ့ဖြိုးရေး မီဒီယေးဝဲပါဝင်သော Web Rsbuild ကိန်းညွှန်းကို ဖန်တီးခြင်း
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // SSE ပြန်လည်တင်ဆက်မှု ချန်နယ်ပါသော Lynx Rsbuild ကိန်းရှင်းကို ဖန်တီးခြင်း
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// ကော်ပိုနင့်စတိုင်စည်းမျဉ်းများကို စစ်ဆေးခြင်း (._styl တွင် ကော်ပိုနင့်များကြား @import ပြုလုပ်ခြင်း မဖြစ်ခွင့်ပြု)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## အင်တာဖေ့စ်

### rsbuildConf

`await rsbuildConf(opts)` က Rsbuild ကိန်းရှင်ပြင်ဆင်မှုအပြည့်အစုံကို ဖန်တီးပေးသည်:

- ယေဘုယျရွေးချယ်စရာများ: `cwd`၊ `target`（`'web'` သို့မဟုတ် `'lynx'`），`entry`၊ `out_dir`（မူလတန်ဖိုး `'dist'`），`from_lang`၊ `is_prod`၊ `manifest`၊ `define`၊ `extra_plugins`၊ `extra_alias`
- Web အထူးသတ်မှတ်ထားသော ရွေးချယ်စရာများ：`html_template`、`dist_root`、`asset_prefix`、`clean_dist`
- `target: 'lynx'` ကို ရွေးချယ်ထားချိန်တွင် [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) ကို လိုဒ်လုပ်ပြီး `@webc.site/web`၊ `clip.js` နှင့် `scroll.js` တို့ကို [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) ၏ သက်ဆိုင်ရာ အကောင်အထည်ဖော်မှုများဆီသို့ အလိုအလျောက် ပြန်လည်လမ်းညွှန်ပေးကာ `all-in-one` ပါကက်ခွဲခြမ်းမှု မူဝါဒကို ချမှတ်ပေးသည်

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` နှင့် အမြဲတမ်းဖြစ်ပေါ်သော event stream လမ်းကြောင်း `I18N_WATCH_PATH`（`'/_i18n_watch'`）တို့ကို ယေဘုယျဝင်ပေါက်မှ တင်ပြထားသည်：

- `.styl` ကို ပြောင်းလဲမယ်မတိုင်ခင် `stylCheck` ကို အရင်လုပ်ဆောင်ပါ
- `$i18n` ပါဝင်သည့် `.js` မော်ဂျူးများကို ပြောင်းလဲရာတွင်၊ အပေါ်ဘက်မှ ကော်ပိုနင့် `i18n/<from_lang>/_.nt` ကို ရှာဖွေပြီး `i18nTransform` ကို ခေါ်ယူပါ
- ဖွံ့ဖြိုးရေးဆာဗာတွင် `/_i18n/<comp_key>/<lang>.js` လိုအပ်ချက်အလိုက် ဘာသာပြန်ညှိနှိုင်းမှုအင်တာဖေ့စ်နှင့် `.nt` ဖိုင်များကို စောင့်ကြည့်၍ SSE တွက်ချက်မှုပို့ဆောင်မှု ပါဝင်သည်

### stylCheck နှင့် stylCompile

`@webc.site/rsbuild/stylCheck.js` မှ တင်သွင်းပါ：

- `stylCheck(code, file_path)`：`/_.styl` ဖြင့် ပြီးဆုံးသော ဖိုင်အားလုံးတွင် `@import` စည်းမျဉ်း ပါဝင်မပါဝင် စစ်ဆေးပြီး ကော်ပိုနင့်အချင်းချင်း ကိုးကားမှုတွေ့ရှိပါက ဖွဲ့စည်းပုံအရ အမှားကို ထုတ်ပြန်ကာ `_.js` တွင် တင်သွင်းရန် အကြံပြုပါ
- `stylCompile(code, file_path, compress = false)`：ပထမဦးစွာ `stylCheck` ကို လည်ပတ်ပြီးနောက် [Stylus](https://stylus-lang.com/) ဖြင့် သန့်ရှင်းသော CSS စာတန်းအဖြစ် ဘာသာပြန်ညှိနှိုင်းပါ

### pluginLynxReload နှင့် lanIpFind

`@webc.site/rsbuild/lynxReload.js` မှ တင်သွင်းပါ：

- `pluginLynxReload()`：`RELOAD_PATH`（`'/_webc_reload'`）SSE အဆက်အသွယ်ကို မှတ်ပုံတင်ပြီး Lynx က အပိုင်းအစီအဆုံးမရှိ ဘာသာပြန်ညှိနှိုင်းပြီးတိုင်း အိမ်ရှင်ကလိုင်န့်ဆီသို့ `data: reload` ကို ပို့ဆောင်ပါ
- `lanIpFind()`：ကိုယ်ပိုင်စက်၏ ပထမဆုံး loopback မဟုတ်သော IPv4 LAN လိပ်စာကို ပြန်ဆုံးဖြတ်ပြီး မိုဘိုင်းစက်များက QR ကုဒ်ဖတ်ခြင်း သို့မဟုတ် ဒီဘက်ဂျ်လိပ်စာ ထည့်သွင်းရန် အသုံးပြုနိုင်ပါ

### ဖော်ပြစတော့ ကိရိယာများနှင့် ပလပ်အင်များ

`@webc.site/rsbuild/site.js` မှ တင်သွင်းပါ：

- `pluginSite({ cwd, ui_dir, from_lang })`：ပေါင်းစပ်ဆိုက် ဖွံ့ဖြိုးတိုးတက်ရေးမုဒ်တွင် `/ls/<lang>.json` နှင့် `/doc/<Comp>/<lang>.md` ကို ဖမ်းဆီး၍ ကွန်ပူနင့်စာရင်းနှင့် ဒေါကူမင့်များကို ဒိုင်းနမစ်အားဖြင့် ပြန်ပို့သည်
- အထောက်အကူ ပါကမ္မတင်ပို့မှုများ：`DEFAULT_SITE`、`siteCompScan`、`siteLangScan`、`docRead`、`briefFromMd`、`lsBuild`、`catalogCodeGen`
