# WebC · ဝဘ် ကိုမ္ပိုနင့် ဖရိမ်ဝေါ့ခ်

လွတ်လပ်သော ဖရိမ်ဝေါ့ခ် မပါဝင်သည့် ဖန်ရှင်အခြေပြု ဝဘ် ကိုမ္ပိုနင့် စနစ်နှင့် စုံဘာသာ တက်ကြပ်သော ဝဘ်ဆိုက် ဖွဲ့စည်းမှု ကိရိယာကြိမ်။

မော်ဂျူတိုင်းသည် သီးသန့် ဒေတာမင်္ဂယ်တွင် source code၊ စတိုင်လ်၊ စုံဘာသာ စကားလုံးများနှင့် preview ဝင်ရိုးကို သိမ်းဆည်းထားပြီး၊ npm dependency မလိုသော၊ တိုက်ရိုက် download လုပ်၍ ပြင်နိုင်သည့် သို့မဟုတ် online URL မှ import လုပ်နိုင်သည့် native ESM ထုတ်ကုန်အဖြစ် build လုပ်နိုင်သည်။

[oxc-parser](https://www.npmjs.com/package/oxc-parser) အပေါ် အခြေခံ၍ compile လုပ်ချိန်တွင် `$i18n` call များကို ပြောင်းလဲပေးသည် — development တွင် key အမည်ဖြင့် စကားလုံးရယူပြီး၊ publish တွင် index ဖြင့် ရယူကာ၊ ဘာသာပြောင်းလဲသည့်အခါ interface ၏ စာလုံးပေကို နေရာတင်တွင် refresh လုပ်သည်။

## ချက်ချင်း စတင်မည်

Global command line ကိရိယာကို install လုပ်ပါ ([Bun](https://bun.sh/) ကို အရင် install လုပ်ရမည်) —

```sh
bun i -g @webc.site/cli
```

ဆိုက်ကို initialize လုပ်ရန်၊ component တည်ဆောက်ရန်၊ local preview ကြည့်ရန်၊ လိုအပ်သည့်အတိုင်း shared component များကို import ချ၊ static ဆိုက်ကို build လုပ်ရန် —

```sh
# လုပ်ငန်းခွင်ဒိုင်ရက်တိုရီတွင် ဆိုက်အသစ်ကို init လုပ်ခြင်း (webc နှင့် skill ကို တစ်ပြိုင်နက် clone/update လုပ်ပြီး အလိုအလျောက် symlink ချိတ်ဆက်ခြင်း)
webc init my-site

# ကော်ပိုနန့်အသစ်အတွက် စတင်ဖွဲ့စည်းပုံ ဖန်တီးခြင်း
webc new Alert

# သရုပ်ပြ ဆိုက် သို့မဟုတ် တစ်ခုတည်းသော component preview ကို ဖွင့်မည် (http://127.0.0.1:3000 သို့ ဝင်ရောက်ရမည်)
webc dev
webc dev Copy

# Shared component များနှင့် ၎င်းတို့၏ dependency များကို ext/webc သို့ download လုပ်မည် (package.json မပြင်လုပ်မည်)
webc add Copy Toast

# အဆင့် (၂) ဖင့် သီးသန့် component package ကို build လုပ်မည် (dist/dl တွင် source code download လုပ်နိုင်သည်၊ dist/pub တွင် online import နှင့် npm package)
webc dl
webc pub

# Static ဆိုက်ကို build လုပ်ပြီး preview ကြည့်မည်
webc site --preview
```

Browser တွင် သို့မဟုတ် front-end code တွင် အဆင့် (၂) မှ build ထုတ်ကုန်ကို တိုက်ရိုက် import လုပ်နိုင်သည် (စတိုင်လ်တစ်မျိုးတည်းသော component များကို side-effect import အဖြစ်သာ သုံးသည်) —

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

WebC source repo အတွင်း ဖွံ့ဖြိုးရာတွင် —

```sh
bun i
bun dev
bun test
```

## စာရွက်စာတမ်း ခရီးမြှောက်ရန်

ချက်ချင်း စတင်ရန် —

- [ဆိုက် တည်ဆောက်၍ ဖွံ့ဖြိုးခြင်း](./start/init.md) — ကိရိယာ install လုပ်ခြင်း၊ ဆိုက် initialize လုပ်ခြင်း၊ ဒေတာမင်္ဂယ် တာဝန်ခွဲခြားမှုနှင့် local development command များ
- [ဆိုက် ပြင်ဆင်ခြင်းနှင့် စာရွက်စာတမ်း စီတက်ခြင်း](./start/site.md) — `site.nt` routing၊ `index.nt` နှင့် `name.md` ခွဲခြားမှုနှင့် template override
- [Component ပြန်သုံးခြင်းနှင့် soft link မြှုန်းချိန်ခြင်း](./start/add.md) — `webc add` မှတဆင့် shared component များနှင့် transit dependency များကို soft link ဖြင့် ပြန်သုံးခြင်း

Component ဖွံ့ဖြိုးခြင်း —

- [Component ဖွံ့ဖြိုးရေး လုပ်ငန်းစဉ်](./guide/dev.md) — အလွှာ (၄) ဆင့် ပြန်သုံးအကျိုးပေး ဖွဲ့စည်းပုံ၊ scaffolding ဖန်တီးခြင်း၊ logic ရေးသားခြင်းနှင့် စစ်ဆေးခွင့်ပြု လုပ်ငန်းစဉ်
- [စတိုင်လ်နှင့် တစ်သားတစ်ဝင်း design သတ်မှတ်ချက်](./guide/styl.md) — `Lg`/`Bg`/`Btn` အခြေခံ စနစ်၊ class name conflict အကာအကွယ်နှင့် liquid glass သတ်မှတ်ချက်
- [Demo ရေးသားခြင်းနှင့် debug လမ်းညွှန်ချက်](./guide/demo.md) — backend မလိုသော preview၊ လိုအပ်သည့်အတိုင်း စုံဘာသာ၊ hot reload နှင့် browser စစ်ဆေးရန် checklist
- [Compile လုပ်ချိန် စုံဘာသာနှင့် စာရွက်စာတမ်း သတ်မှတ်ချက်](./guide/i18n.md) — စကားလုံးပေါင်း format၊ `$i18n` macro၊ dynamic data source များ ပြောင်းလဲခြင်းနှင့် `webc tran` အလိုအလျောက် ဘာသာပြန်ခြင်း
- [Component မျက်နှာပြင်](../../ui/) — publish လုပ်ပြီးသော module အားလုံးနှင့် real-time interactive demo များကို ကြည့်ရှုခြင်း

Build နှင့် ပူးပေါင်းဆောင်ရွက်ခြင်း —

- [Component အဆင့် (၂) ဖင့် ပံ့ပိုးခြင်းနှင့် online import](./ship/pack.md) — `webc dl`၊ `webc pub`၊ online URL import နှင့် သီးသန့် စကားလုံးပေါင်း compile လုပ်ခြင်း
- [Static ဆိုက် build လုပ်ခြင်းနှင့် deploy လုပ်ခြင်း](./ship/deploy.md) — `page`၊ `s3`၊ `app` ပုံစံ (၃) ခု၊ index ဖန်တီးခြင်းနှင့် commit မတိုင်မီ gate check
- [AI ပူးပေါင်းဆောင်ရွက်ခြင်းနှင့် Skill သတ်မှတ်ချက်](./ship/skill.md) — `webc.skill` အလိုအလျောက် ဝင်ရောက်ခြင်း၊ သတ်မှတ်ချက် checklist နှင့် ပူးပေါင်းဆောင်ရွက်မှု ပြီးဆုံးသော လမ်းကြောင်း

## Package ဖွဲ့စည်းပုံနှင့် ဒေတာမင်္ဂယ်

- [@webc.site/3d](../../pkg/3d/) — WGSL shader minifier၊ Rspack loader နှင့် WebGPU validation ကိရိယာ၊ အသေးစိတ် [သုံးဖက်မြင် ကိရိယာ စာရွက်စာတမ်း](../../pkg/3d/i18n/zh/README.md) ကိုကြည့်ပါ
- [@webc.site/cli](../../pkg/cli/) — scaffolding၊ debug၊ ဘာသာပြန်ခြင်း၊ အဆင့် (၂) ဖင့် ပံ့ပိုးခြင်း၊ component download နှင့် ဆိုက်ဖွဲ့စည်းမှု command line၊ အသေးစိတ် [Command line စာရွက်စာတမ်း](../../pkg/cli/i18n/zh/README.md) ကိုကြည့်ပါ
- [@webc.site/compile](../../pkg/compile/) — `$i18n` syntax tree compiler၊ dependency scanner နှင့် `.nt` ဘာသာစာတည်းစာ ကိုက်ညီမှု စစ်ဆေးကိရိယာ
- [@webc.site/pugc](../../pkg/pugc/) — Pug isomorphic template compiler၊ server-side HTML နှင့် browser-side incremental DOM module များကို ထုတ်လုပ်သည်
- [@webc.site/rsbuild](../../pkg/rsbuild/) — Stylus validation၊ bootstrap generator နှင့် `$i18n` compile transform ပေါင်းစပ်ထားသော [Rsbuild](https://rsbuild.dev/) plugin
- [@webc.site/site](../../pkg/site/) — Pug နှင့် Markdown အခြေခံ static ဆိုက်နှင့် စုံဘာသာ package စနစ်၊ အသေးစိတ် [ဆိုက် build interface](../../pkg/site/i18n/zh/README.md) ကိုကြည့်ပါ

ဒေတာမင်္ဂယ် တာဝန်များ —

- `ui/<မော်ဂျူအမည်>/` — သီးသန့် အသုံးပြုနိုင်ပြီး download လုပ်နိုင်သော first-class မော်ဂျူ အားလုံး၊ pure JS ကိရိယာများ (lowerCamelCase naming)、အခြေခံ စတိုင်လ်များ (UpperCamelCase pure style side-effect entry) နှင့် interaction/layout/3D components (UpperCamelCase၊ `demo/` နှင့် `i18n/<ဘာသာ>/` ပါဝင်သည်) ဟူ၍ ခွဲခြားထားသည်။ ပြည့်စုံသော စာရင်းအင်း [Component မျက်နှာပြင်](../../ui/) တွင် ကြည့်နိုင်သည်။
- `site/` — သရုပ်ပြ ဆိုက်ကို စုံတွဲစနစ်၊ [site.nt](../../site/site.nt) နှင့် Pug templates အခြေခံ၍ ဆိုက်တစ်ခုလုံး၏ ခန္ဓာကိုယ်နှင့် interaction များကို တည်ဆောက်သည်။

## AI သို့မဟုတ် ဉာဏ်ရည်မြင့် စနစ်အတွက် Skill သတ်မှတ်ချက်

မျှဝေထားသော spec repository `webc.skill` တွင် coding agent များအတွက် ရွေးချယ်ချုပ်စည်းထားသော rules များကို သိမ်းဆည်းထားသည်။ `webc init my-site` ကို execute လုပ်ခြင်း သို့မဟုတ် downstream ဆိုက်တွင် `bun i` ကို run လုပ်ခြင်း (`webc hook install` ကို trigger ဖြစ်စေသည်) နှစ်မျိုးစလုံးသည် parent directory `../webc` နှင့် `../skill` တို့ကို တစ်ပြိုင်နက် clone/update လုပ်ပြီး အလိုအလျောက် relative symlink များကို ဖန်တီးပေးသည်။ အပြည့်အစုံ spec စာရင်းနှင့် collaboration workflow များကို [AI ပူးပေါင်းဆောင်ရွက်မှုနှင့် Skill စံသတ်မှတ်ချက်များ](./ship/skill.md) တွင် ကြည့်ရှုနိုင်သည်။ develop လုပ်မီ [အတွင်းသွင်း component များ အမြန်ကြည့်ရှုလမ်းညွှန်](../../skill/ls.md) ကို တိုက်ရိုက်ဖတ်ရှုနိုင်သည်။

## Test နှင့် verification

Repository root directory တွင် `bun test` နှင့် `bun run check` များကို လုပ်ဆောင်ပါ၊ `$i18n` compile လုပ်ချိန် rewrite၊ dependency boundary အပြည့်အဝ ကွာခြား၊ headless component runtime၊ Markdown/MathML parser များ၊ အဆင့် (၂) ဖင့် ပံ့ပိုးခြင်း build နှင့် static ဆိုက် build များအတွက် cover လုပ်ထားသည်။ ဘာသာပြန်ခြင်းနှင့် deploy သုံးနည်းအကြောင်း အသေးစိတ် [Compile လုပ်ချိန် စုံဘာသာနှင့် စာရွက်စာတမ်း သတ်မှတ်ချက်](./guide/i18n.md)၊ [Static ဆိုက် build နှင့် deploy](./ship/deploy.md) နှင့် [Command line စာရွက်စာတမ်း](../../pkg/cli/i18n/zh/README.md) တွင် ကြည့်ပါ။
