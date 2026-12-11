# @webc.site/rsbuild

webc အတွက် [Rsbuild](https://rsbuild.dev/) compile plugin၊ စတိုင်စစ်ဆေးကိရိယာနှင့် မျှဝေ boot code ဖန်တီးကိရိယာ။

Stylus compile နှင့် ကော်ပနင့်အချင်းချင်း စတိုင်ကန့်သတ်မှုစစ်ဆေးခြင်းကို တပ်ဆင်ခြင်း၊ ကော်ပနင့်/ပြသမှု နယ်နိမိတ်အလိုက် `$i18n` macro များကို ပြန်လည်ရေးသားခြင်း၊ ဖွံ့ဖြိုးတိုးတက်ကာလအတွက် လိုအပ်သလို ဘာသာစကားပက်ကေ့ချ်များနှင့် SSE hot-reload interface ပေးခြင်း၊ runtime လမ်းကြောင်းမြေပုံနှင့် boot code ဖန်တီးခြင်းတို့ကို တာဝန်ယူသည်။

## အသုံးပြုခြင်း

ဤပြသချက်သည် [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) မှ ရယူထားသည်：

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// WebC Stylus နှင့် $i18n compile plugin များပါဝင်သော config ကို ဖန်တီးခြင်း
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// ကော်ပိုနင့်စတိုင်စည်းမျဉ်းများကို စစ်ဆေးခြင်း (._styl တွင် ကော်ပိုနင့်များကြား @import ပြုလုပ်ခြင်း မဖြစ်ခွင့်ပြု)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## အင်တာဖေ့စ်

### rsbuildConf

`rsbuildConf(opts)` သည် ပြည့်စုံသော Rsbuild configuration object ကို ဖန်တီးပေးသည်-

- ယေဘုယျ options များ: `cwd`၊ `entry`၊ `out_dir` (default `'dist'`)၊ `from_lang`၊ `is_prod`၊ `manifest`၊ `demo_manifest`၊ `define`၊ `extra_plugins`၊ `extra_alias`
- ထုတ်လွှတ်မှုနှင့် စာမျက်နှာ options များ: `html_template`၊ `asset_prefix`၊ `clean_dist`၊ `disable_html`၊ `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`၊ event stream လမ်းကြောင်း `I18N_WATCH_PATH` (`'/_i18n_watch'`)၊ အထောက်အကူပြု functions များဖြစ်သော `compDirFind` နှင့် `devLangLoad` တို့ကို default entry မှ export လုပ်ထားသည်:

- `.styl` ကို ပြောင်းလဲမယ်မတိုင်ခင် `stylCheck` ကို အရင်လုပ်ဆောင်ပါ
- `$i18n` ပါဝင်သော `.js` module များကို convert လုပ်ရာတွင် အထက်ဘက်မှ အနီးဆုံး `i18n/<from_lang>/_.nt` ကို ရှာဖွေသတ်မှတ်ပြီး (`demo/` directory နယ်နိမိတ်တွင် ပြသမှုဖိုင်များက ကော်ပနင့်မူလစာသားများကို နယ်နိမိတ်ဖောက်ကျော် အသုံးမပြုမိစေရန် အလိုအလျောက် ဖြတ်တောက်သည်)
- Production mode တွင် အဓိက package စာသားများကို `manifest` မှတစ်ဆင့် `i18nReg` အဖြစ် compile လုပ်ပြီး၊ ပြသမှု package စာသားများကို `demo_manifest` မှတစ်ဆင့် `i18nComp` အဖြစ် compile လုပ်သည်။ Dev server တွင် `/_i18n/<comp_key>/<lang>.js` လိုအပ်သလို compile interface နှင့် `.nt` ဖိုင်များကို စောင့်ကြည့်သော SSE push များကို အတွင်းပိုင်း တပ်ဆင်ထားသည်

### boot နှင့် runtimeMapBuild

`@webc.site/rsbuild/boot.js` မှ import လုပ်သည်:

- `runtimeMapBuild()`：`@webc.site/i18n` နှင့် အတွင်းပိုင်း CSS ထည့်သွင်းကိရိယာ၏ လက်တွေ့လမ်းကြောင်းကို ဖြတ်ဖြတ်ကိုင်ဖြတ်ဖြတ် ဖတ်ရှုပြီး Rsbuild `alias` နှင့် `dl` ဆော့ဖ်ဝဲတည်ဆောက်ရေးအတွက် `dl_map` ကို တစ်ပြိုင်နက်ပြန်ပေးသည်
- `i18nBootCode(opts)`: မျှဝေသုံးစွဲသော `langConf` နှင့် `/_i18n_watch` dev watch boot code ကို ဖန်တီးပေးသည်

### stylCheck နှင့် stylCompile

`@webc.site/rsbuild/stylCheck.js` မှ တင်သွင်းပါ：

- `stylCheck(code, file_path)`：`/_.styl` ဖြင့် ပြီးဆုံးသော ဖိုင်အားလုံးတွင် `@import` စည်းမျဉ်း ပါဝင်မပါဝင် စစ်ဆေးပြီး ကော်ပိုနင့်အချင်းချင်း ကိုးကားမှုတွေ့ရှိပါက ဖွဲ့စည်းပုံအရ အမှားကို ထုတ်ပြန်ကာ `_.js` တွင် တင်သွင်းရန် အကြံပြုပါ
- `stylCompile(code, file_path, compress = false)`：ပထမဦးစွာ `stylCheck` ကို လည်ပတ်ပြီးနောက် [Stylus](https://stylus-lang.com/) ဖြင့် သန့်ရှင်းသော CSS စာတန်းအဖြစ် ဘာသာပြန်ညှိနှိုင်းပါ
