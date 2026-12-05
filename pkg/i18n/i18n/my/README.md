# @webc.site/i18n

Web နှင့် [Lynx](https://lynxjs.org/) ကြားတွင် အသုံးပြုသော လွယ်ကူသော များစွာဘာသာစကား runtime state မှီပွားမှုနှင့် on-demand loader။

`globalThis[Symbol.for('webc:i18n')]` ကိုသုံး၍ real-time state bus ကို share လုပ်ပြီး၊ online import လုပ်ထားသော component များ သို့မဟုတ် hybrid loading instance များသည် current tab တွင် ဘာသာစကားပြောင်းလဲမှုကို real-time တွင် sync လုပ်နိုင်ကြောင်း၊ ထို့အပြင် `BroadcastChannel` အားသုံး၍ same-origin tab အခြားများသို့လည်း sync လုပ်နိုင်ကြောင်း အာမခံသည်။

## အသုံးပြုနည်း

[basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js) မှ sample：

```js
import {
  LANG,
  i18nReg,
  i18nReset,
  langConf,
  langSet,
  onLang
} from '@webc.site/i18n'

const PACKS = {
    zh: [['ကြိုဆိုပါသည်', ['မင်္ဂလာပါ၊', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// ပံ့ပိုးထားသော ဘာသာစကားများ၊ ကြိုတင် ဘာသာစကားနှင့် async language pack loader ကို ပြင်ဆင်ချိတ်ဆက်သည်
langConf({
  lang_li: ['zh', 'en'],
  lang: 'zh',
  prod_load: async (code) => PACKS[code]
})

const unWatch = onLang((code) => console.log('lang:', code)),
  unComp = i18nReg(0, ([title, greet]) => {
    console.log(LANG, '->', title, '|', greet('WebC'))
  })

await tick()
// ဘာသာစကား ပြောင်းလဲပြီးနောက် target language pack ကို auto ဖြင့် fetch လုပ်ပြီး active component callback များကို ပြန်လည် အလုပ်လုပ်စေသည်
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## API

### State မြဳဒီ

- `LANG`： current active language code ကို read-only အဖြစ် export လုပ်သည်
- `LANG_LI`： config တွင် ပါသော available language code များစာရင်းအားလုံးကို read-only အဖြစ် export လုပ်သည်

### langConf

`langConf(opts)` runtime config ကို initialize သို့မဟုတ် update လုပ်ရန်၊ named config object ကို လက်ခံသည်：

- `lang_li`：အသုံးပြုနိုင်သော ဘာသာစကား code array
- `lang`： ကြိုတင် force လုပ်ထားသော initial language; skip လုပ်ပါက `localStorage.L`၊ `lang_li[0]` သို့မဟုတ် `'zh'` နှင့် fallback လုပ်သည်
- `from_lang`：fallback source ဘာသာစကား code
- `lang_map`： language code မှ production language pack URL သို့ mapping object
- `base`：ထုတ်လုပ်မှုပက်ကေ့ချ်၏ နှိုင်းရလမ်းကြောင်းအစပိုင်း၊ ပုံမှန်အားဖြင့် `'/'`
- `dev_base`： development mode တွင် component အလိုက် fetch လုပ်ရန် path prefix, default `'/_i18n/'`
- `prod_load` / `dev_load`： custom async loaders၊ cross-thread bridge သို့မဟုတ် memory testing အတွက် သင့်တော်သည်

### langSet

`langSet(code)` current language ကို ပြောင်းလဲ၊ local storage ကို update လုပ်ပြီး `BroadcastChannel('webc:lang')` အားသုံး၍ same-origin tab အခြားများသို့ sync လုပ်ကာ subscriber အားလုံးကို notify လုပ်သည်။

### onLang

`onLang(fn)` global language change callback ကို register လုပ်သည်; `LANG` initialized ဖြစ်ပါက မှန်မှန် ကြိုတင်လုပ်ဆောင်ပြီး၊ unbind function ကို return လုပ်သည်။

### $i18n

compile-time placeholder marker function။ [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) ဖြင့် ပြောင်းလဲမထားဘဲ runtime တွင် တိုက်ရိုက် call လုပ်ပါက exception ကို throw လုပ်သည်။

### compile ထုတ်လုပ်သော runtime interface

အောက်ပါ function များကို compile plugin သို့မဟုတ် standalone component packager က auto ဖြင့် generate လုပ်ပြီး call လုပ်သည်：

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`： standalone export နှင့် online URL component အတွက် self-contained on-demand loading binding; `langConf` ကို explicitly call မထားပါက `localStorage.L`၊ `navigator.language` နှင့် `from_lang` ဖြင့် initial language ကို match လုပ်ပြီး `new URL(base_rel + lang + '.js', meta_url)` ဖြင့် language pack ကို load လုပ်ကာ cache လုပ်သည်
- `i18nReg(comp_id, apply)`： production full-bundle mode တွင် component ID ကို bind လုပ်ပြီး၊ full bundle ကို fetch လုပ်ပြီး `bundle_li[comp_id]` ဖြင့် `apply` ကို call လုပ်သည်၊ request sequence number ဖြင့် concurrent out-of-order overwrite ကို ကာကွယ်သည်
- `i18nDev(comp_key, apply)`： development mode တွင် `comp_key` အလိုက် single component entries ကို fetch လုပ်ပြီး version number refresh hook ကို register လုပ်သည်
- `i18nDevDrop(comp_key)`： development mode တွင် component version number ကို auto-increment လုပ်ပြီး၊ component cache ကို clear လုပ်ကာ current entries ကို ချက်ချင်း ပြန်လည် fetch လုပ်သည်
- `devUrl(comp_key, code)`： `?v=` cache-busting parameter ကိုပါသော development bundle request URL ကို compute လုပ်သည်
- `i18nApply(code, bundle_li)`： Lynx main thread က background မှ ပို့ပေးသော data ကို ခံရပြီးနောက် production cache တွင် inject လုပ်ကာ language ကို apply လုပ်သည်
- `i18nReset()`： runtime cache ကို reset လုပ်၊ `BroadcastChannel` ကို close လုပ်၊ subscription နှင့် config state များကို clear လုပ်ပြီး unit test isolation အတွက် သုံးသည်

### tplBind

`@webc.site/i18n/tpl.js` မှ import လုပ်သည်：

- `tplBind(entry_li)`： Lynx compact fragment array (plain integer သည် raw parameter index ဖြစ်ပြီး၊ single-element array `[idx]` သည် HTML escape interpolation ဖြစ်သည်) ကို callable string သို့မဟုတ် closure function အဖြစ် bind လုပ်သည်။
