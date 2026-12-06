# ကွန်ပွန်နင့် ဖန်တီးလုပ်ငန်းစဉ်

Web နှင့် Lynx နှစ်မျိုးစီအတွက် အဆင့် ၄ မျိုး ပြန်သုံးနိုင်သော ကွန်ပွန်နင့် ဖွဲ့စည်းအமைအဆိပ်နှင့် ဖန်တီးရေးလုပ်ငန်းစဉ်။

## ၁။ အဆင့်ခွဲခြားခြင်းနှင့် အသုံးမျှဝေကုဒ် ပြန်သုံးခြင်း

- ပလက်ဖော်မ် မူလအဆင့် [pkg/](../../pkg/)။ cross-platform node mapping၊ reactive နှင့် compiler ကို ထည့်သိမ်းထားပြီး၊ visual theme သို့မဟုတ် business logic မရေးပါ
- မူပိုင် JS utility အဆင့်（`ui/<name>/`၊ camelCase နာမည်ပေးနည်း၊ ဥပမာ [scrollHide](../../ui/scrollHide/)၊ [outTap](../../ui/outTap/)၊ [key](../../ui/key/)၊ [store](../../ui/store/)၊ [rx](../../ui/rx/)၊ [route](../../ui/route/)）။ ကွန်ပွန်နင့်ကြား ပြန်သုံးရန် မူပိုင် JS behavior နှင့် utility logic ကို ထည့်သိမ်းထားသည်။ `_.styl` နှင့် `demo/` မပါဝင်ဘဲ၊ `webc add`၊ CDN single-file import နှင့် showcase site ၏「မူပိုင် JS Utility」category တွင် first-class module အဖြစ် ပါဝင်နိုင်သည်（detail page တွင် install method နှင့် documentation များသာ ပြသသည်）
- အခြေခံ style ကွန်ပွန်နင့် အဆင့်（`style` type၊ PascalCase နာမည်ပေးနည်း）။ ဥပမာ [Lg](../../ui/Lg/)（design tokens နှင့် glass material）၊ [Bg](../../ui/Bg/)（seamless canvas background）၊ [Btn](../../ui/Btn/)（တူညီသော button system），`_.js` တွင် မိမိ `_.styl` နှင့် မူပိုင် အခြေခံ ကွန်ပွန်နင့် များကိုသာ import လုပ်သည်
- interaction နှင့် content ကွန်ပွန်နင့် အဆင့်（`ui` type၊ PascalCase နာမည်ပေးနည်း）။ အခြေခံ style ကွန်ပွန်နင့်နှင့် မူပိုင် JS utility module များကို ပြန်သုံးပြီး၊ မူပိုင် function mount interface ကို export လုပ်ကာ `unmount` ကို return လုပ်သည်
- showcase site assembly အဆင့် [site/](../../site/)။ routing၊ `/ls` နှင့် `/doc` data fetching၊ two-column layout skeleton တို့ကိုသာ ထားရှိပြီး၊ general-purpose interaction နှင့် utility များကိုလုံးလုံး `ui/` သို့ ရွှေ့သွင်းထားသည်

## ၂။ Scaffolding နှင့် directory စီမံချက်

- သစ်တည်မည်မတိုင်မီ [ui/](../../ui/) တွင် ရှိနေပြီးသား ကော်ပိုနင့်များနှင့် [ကော်ပိုနင့်ညွှန်းကိန်း](./README.md#အတွင်းသွင်းကော်ပိုနင့်များ) ကို ဦးစွာသုံးသပ်ပါ၊ ပြန်လည်အသုံးပြုနိုင်သော အခြေခံစွမ်းဆောင်ရည်များကို ဦးစားပေးပြန်လည်အသုံးပြုခြင်း သို့မဟုတ် တိုးချဲ့အသုံးပြုပါ။
- command ကို run ပေးပြီး directory skeleton ကို ဖန်တီးပါ၊ ကွန်ပွန်နင့်နာမည်များကို PascalCase ဖြင့် အသုံးပြုပါ။

```sh
bun new Alert
```

- Directory structure သဘောတရား။
  - `ui/<Comp>/_.js`။ ကွန်ပွန်နင့် main entry
  - `ui/<Comp>/_.styl`။ ကွန်ပွန်နင့် style
  - `ui/<Comp>/demo/`။ stand-alone preview entry（`webc add` run ၎ောအခါ အလိုအလျောက် ignore လုပ်သည်）
  - `ui/<Comp>/i18n/zh/_.nt`။ Chinese translation entries（text ရှိပါက ဖန်တီးပါ）
  - `ui/<Comp>/i18n/zh/README.md`：တရုတ်ဘာသာ ရှင်းလင်းချက်စာတမ်း
  - `ui/<Comp>/svg/`။ ကွန်ပွန်နင့်ယာကရန်သာ အသုံးပြုသော SVG icon များ（လိုအပ်ပါက ဖန်တီးပါ）

## ၃။ ကွန်ပွန်နင့် logic ရေးသားခြင်း（`ui/<Comp>/_.js`）

- ဖန်တီးရေးစတင်မီ [JS ကုဒ်စံဆောင်ရွက်ချက်](../../skill/js.md) ကို ကြည့်ပါ（မူပိုင် function တွင် `class` မပါ၊ arrow function အသုံးပြုခြင်း၊ `const` declaration များကို combine လုပ်ခြင်း၊ list variable များသည် `_li` နှင့်သိမ်းခြင်း၊ English comment）။
- node နှင့် event များအားလုံး `@webc.site/web` မှ primitive များကို import လုပ်ပါ။
  - container နှင့် tag။ `$div`၊ `$b`၊ `$btn`၊ `$span`၊ `$a`၊ `$img`၊ `$scroll`၊ `$new`
  - operation နှင့် binding။ `$txt`၊ `$cls`၊ `$toggle`၊ `$attr`၊ `$style`၊ `$add`၊ `$ins`၊ `$rm`၊ `$on`၊ `$root`၊ `$esc`
- `document.createElement` ကို တိုက်ရိုက် call ပြီးမရပါ။ dynamic list ၏ child node များကို clear သို့မဟုတ် replace လုပ်သည့်အခါ `$rm` ကို အသုံးပြုပါ၊ `.textContent = ''` ပေါ်မတည်သိုင်းပါ။ Web၊ Lynx နှင့် headless test environment တို့တွင် behavior တူညီစေရန်။
- Data API ကို backend နှင့် decouple လုပ်ထားပြီး၊ data fetching နှင့် state callback များကို parameter မှတစ်ဆင့် pass လုပ်ပါ။ external list သို့မဟုတ် options ကို လက်ခံသော ကွန်ပွန်နင့်များအတွက် `(lang) => ...` loader ကို ထောက်ပံ့ရမည် သို့မဟုတ် `setList`/`setOpts` update handle များပေးရမည်။ language အပြောင်းအလဲတွင် refresh မလုပ်ဘဲ sync update ဖြစ်စေရန်（အသေးစိတ် [multilingual နှင့် documentation စံဆောင်ရွက်ချက်](./i18n.md) ကို ကြည့်ပါ）။
- ကွန်ပွန်နင့်ကြား dependency များကို relative path ဖြင့် တိုက်ရိုက် import လုပ်ပါ（ဥပမာ `import '../Btn/_.js'` သို့မဟုတ် `import scrollHide from '../scrollHide/_.js'`），[dl.js](../../pkg/cli/src/cmd/dl.js) နှင့် `webc add` သည် transitive dependency များကို အလိုအလျောက် resolve လုပ်ပေးသည်။

## ၄။ Style နှင့် icon ရေးသားခြင်း（`ui/<Comp>/_.styl`）

- [Style နှင့် seamless design စံဆောင်ရွက်ချက်](./styl.md) ကိုလိုက်နာပါ၊ `Lg` variable tokens နှင့် `Btn` class name များကို ဦးစွာ ပြန်သုံးပါ၊ ကွန်ပွန်နင့်ကြား `@import` မလုပ်ရပါ။

## ၅။ Stand-alone demo နှင့် documentation ရေးသားခြင်း

- Demo စံဆောင်ရွက်ချက်များကို [Demo နှင့် debugging guide](./demo.md) တွင်ကြည့်ပါ၊ translation entries နှင့် README စံဆောင်ရွက်ချက်များကို [multilingual နှင့် documentation စံဆောင်ရွက်ချက်](./i18n.md) တွင်ကြည့်ပါ။

## ၆။ Test နှင့် visual acceptance

1. [ui.components.test.js](../../test/ui.components.test.js) တွင် အသစ်ဖန်တီးသော ကွန်ပွန်နင့် unit test များထည့်ပါ။ `ui/` directory တွင် add/remove လုပ်ခြင်း သို့မဟုတ် ကွန်ပွန်နင့်ကြား dependency ပြောင်းလဲမှု သက်ဆိုင်ပါက [site.test.js](../../test/site.test.js)၊ [dist.test.js](../../test/dist.test.js) နှင့် [cli.test.js](../../test/cli.test.js) များကိုလည်း sync update လုပ်ပါ။
2. `bun test` ကို run လုပ်ပြီး ကွန်ပွန်နင့် behavior၊ two-step build（`dl` -> `pub`）、`add` dependency install နှင့် showcase site build များကိုစစ်ဆေးပါ။
3. `bun dev <Comp>` နှင့် `bun dev` ကို run လုပ်ပြီး browser တွင် `http://127.0.0.1:3000` ကိုဖွင့်ကာ desktop（`1280x800`）နှင့် mobile（`390x844`）ကိုစစ်ဆေးပါ။ Lynx side ကို verify လုပ်လိုပါက [Lynx cross-platform debugging guide](./lynx.md) အတိုင်းလုပ်ဆောင်ပါ။

## ၇။ ပြန်လည်စစ်ဆေးခြင်းနှင့် multilingual translation

- [JS ကုဒ်စံဆောင်ရွက်ချက်](../../skill/js.md) နှင့် [Style နှင့် seamless design စံဆောင်ရွက်ချက်](./styl.md) တို့နှင့်နှိုင်းယှဉ်ပြီး duplicate code နှင့် class name conflict များကိုပြန်လည်စစ်ဆေးပါ။
- Chinese documentation နှင့် translation entries များကို finalise ပြီးအောင်ပြေစစ်ပြီးနောက် `bun run tran` ကို run လုပ်ကာ ကျန်သော language version များကို sync generate လုပ်ပါ။
