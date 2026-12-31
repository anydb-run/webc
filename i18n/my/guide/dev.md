# ကွန်ပိုနင့် ဖန်တီးလုပ်ငန်းစဉ်

၄ အလွှာ ကျပ်သိပ် ကွန်ပိုနင့် architecture နှင့် ဖန်တီးလုပ်ငန်းပိတ်စက်ဝိုင်း။

## ၁။ အလွှာခွဲခြားခြင်းနှင့် ယေဘုယျ ကုဒ် ပြန်သုံးခြင်း

- ပလက်ဖော်မ primitive layer [pkg/](../../../pkg/) : compiler၊ runtime primitive နှင့် build tool များ ထားသည့်နေရာ။ visual theme သို့မဟုတ် business logic မရေးပါ။
- Pure JS utility layer (`ui/<name>/`၊ camelCase naming၊ e.g. [dom](../../../ui/dom/)၊ [key](../../../ui/key/)၊ [lazyMount](../../../ui/lazyMount/)၊ [link](../../../ui/link/)၊ [outTap](../../../ui/outTap/)၊ [router](../../../ui/router/)၊ [rx](../../../ui/rx/)၊ [scrollHide](../../../ui/scrollHide/)၊ [scrollSpy](../../../ui/scrollSpy/)၊ [store](../../../ui/store/)) : ကွန်ပိုနင့်အကြား ပြန်သုံးရသည့် pure JS behavior နှင့် utility logic ထားသည့်နေရာ။ `_.styl` နှင့် `demo/` မပါဝင်။ first-class module အဖြစ် `webc add`၊ CDN single-file import တွင် ပါဝင်နိုင်ပြီး၊ showcase site တွင် သုံးစွဲမှုအရ "Pure Script" သို့မဟုတ် "Request & Routing" စသည့် category များတွင် ထည့်သွင်းပါ။
- အခြေခံ style component layer (`style` class၊ PascalCase naming) - [Lg](../../../ui/Lg/) (design token နှင့် glass material)၊ [Bg](../../../ui/Bg/) (seamless canvas background)၊ [Btn](../../../ui/Btn/) (unified button system)၊ [Badge](../../../ui/Badge/)၊ [DocGrid](../../../ui/DocGrid/)၊ [Load](../../../ui/Load/)။ `_.js` တွင် JS export မည်သို့မျှမပါဝင်ဘဲ၊ ကိုယ်ပိုင် `_.styl` နှင့် အခြေခံ style component side-effect import များသာ ပြုလုပ်သည်။
- Interaction နှင့် content component layer (`ui` class၊ PascalCase naming) - အခြေခံ style component များနှင့် pure JS utility module များကို ပြန်သုံးပြီး၊ pure function mount interface ကို export လုပ်ကာ unmount handle သို့မဟုတ် control collection ကို ပြန်အပ်။ (handle အများအပြား tuple ဖြစ်ပါက `unmount` ကို နောက်ဆုံးထုတ်၊ ၄ ချက်နှင့်အထက် ဖြစ်ပါက named object ပြန်အပ်)။
- Showcase site assembly layer [site/](../../../site/) - page config [site.nt](../../../site/site.nt)၊ Pug skeleton နှင့် entry script များကို ထားရှိသည်။ general interaction, primitive နှင့် layout များအားလုံးကို `ui/` သို့မဟုတ် `pkg/` သို့ အောက်သို့ ရွှေ့သည်။
- Shared demo layout [ui/_demo/](../../../ui/_demo/) - `_` prefix directory ကို component `demo/` တွင် sample data generate function များနှင့် shared layout style (`.DemoRow`၊ `.DemoCol`၊ `.DemoMsg` စသည်) ပြန်သုံးရန် အသုံးပြုသည်။ compile နှင့် distribute လုပ်ငန်းစဉ်တွင် underscore prefix directory များကို အလိုအလျောက် လွတ်ပစ်သည်။

## ၂။ Scaffolding နှင့် directory စီစဉ်ခြင်း

- အသစ် ထည့်မည်ဖြစ်ပါက [ui/](../../../ui/) တွင် ရှိပြီးသား component များနှင့် [component quick reference](../../../skill/ls.md) ကို အရင်သုံးသပ်ပါ။ ပြန်သုံးနိုင်သော အခြေခံ capability များကို ဦးစွာ ပြန်သုံးသို့မဟုတ် ချဲ့ထွင်ပါ။
- Scaffolding သည် [component grouping](../../../site/compGroup.js) ကို အလိုအလျောက် update လုပ်သည်။ camelCase utility များကို `cat_js` တွင် ထည့်၊ PascalCase component များကို `cat_ui` တွင် ထည့်ပြီး၊ `--cat` ကို သုံး၍ ရှိပြီးသား group ကို ချိတ်ဆက်နိုင်သည်။ repo root directory တွင် `bun new motionCurve` ကို run လုပ်၍ camelCase pure script component ကို ဖန်တီးပါ။ Scaffolding သည် `_.js` နှင့် `i18n/zh/README.md` များသာ generate လုပ်သည်။ sample function များကို အစားထိုးပြီး၊ standalone import နှင့် actual caller များကို အသီးသီး စစ်ဆေးပါ။ [ease](../../../ui/ease/) နှင့် [textSegment](../../../ui/textSegment/) ကို ကိုးကားနိုင်ပါသည်။
- Style နှင့် demo ပါသော component များအတွက် PascalCase naming သုံးပါ။ အောက်ပါ command ကို run လုပ်၍ complete directory ကို generate ပါ။

```sh
bun new Alert
```

- Directory structure သဘောတူညီချက် -
  - `ui/<Comp>/_.js` - ကွန်ပိုနင့် main entry
  - `ui/<Comp>/_.styl` - component style
  - `ui/<Comp>/demo/` - standalone preview entry နှင့် `demo/i18n/zh/_.nt` demo entry များ (`dl`/`pub` နှင့် `add` ကို အလိုအလျောက် လွတ်ပစ်)
  - `ui/<Comp>/i18n/zh/_.nt` - component အမျိုးသားဘာသာစကား entry များ (component မူလအာစည်းမှ သုံးထားသော စာသားများသာ ထား)
  - `ui/<Comp>/i18n/zh/README.md` - component အမျိုးသားဘာသာစကား ရှင်းလင်းချက် document
  - `ui/<Comp>/svg/` - component ကိုယ်ပိုင် SVG icon များ (လိုအပ်လျှင် ဖန်တီး)

## ၃။ Component logic ရေးသားခြင်း (`ui/<Comp>/_.js`)

- ဖန်တီးမည်ဖြစ်ပါက [JS code convention](../../../skill/js.md) ကို အရင်ဖတ်ပါ (pure function တွင် `class` မသုံး၊ arrow function သုံး၊ `const` declaration များကို merge လုပ်၊ list variable များ `_li` နှင့် နိဂုံးချုပ်၊ English comments)။
- Node, query နှင့် cleanup များကို [dom](../../../ui/dom/) (`../dom/_.js`) ကနေ primitive များကို သုံးပြု -
  - Container နှင့် tag များ - `$div`၊ `$b`၊ `$btn`၊ `$span`၊ `$a`၊ `$img`၊ `$scroll`၊ `$new`
  - Operations နှင့် query များ - `$txt`၊ `$cls`၊ `$join`၊ `$toggle`၊ `$attr`၊ `$get`၊ `$has`၊ `$find`၊ `$style`၊ `$add`၊ `$ins`၊ `$rm`၊ `$clear`
  - Events နှင့် unmount များ - `$on`၊ `$esc`၊ `$root`၊ `$un` (unmount function များစုံကို aggregate လုပ်ပြီး idempotent cleanup ကို မျှော်စွဲသည်)၊ `$unPush` (function type များသာရှိသော optional unmount handle များကို စုဆောင်း)။
- `document.createElement` ကို တိုက်ရိုက် call လုပ်ရန် တားမြစ်။ Dynamic list child node များကို cleanup သို့မဟုတ် replace လုပ်ရာတွင် `$rm` သို့မဟုတ် `$clear` ကို သုံးပြီး၊ `.textContent = ''` ကို မသုံးပါ။ Browser နှင့် headless test environment များတွင် တူညီသော behavior ကို ရရှိစေရန်။
- Component တွင် business request ကို တိုက်ရိုက် ပို့ရန် တားမြစ်။ လိုအပ်သော interface များကို position အရ `init(load, submit)` တွင်းသို့ pass လုပ်ပြီး၊ option feature တစ်ခု၏ callback များကို position အရ တစ်ကြိမ်တည်း `setXxx(a, b, c)` တွင်းသို့ pass လုပ်ကာ အတူတူ register နှင့် unregister လုပ်ပါ။ Demo တွင် local data ကို ပေးထားပြီး၊ production site တွင် request callback ကို ကိုယ်တိုင် inject လုပ်ပါ။ ပြည့်စုံသော example များကို [component development guide](../../../skill/webc.md) တွင် ကြည့်ပါ။
- ပြင်ပစာရင်း သို့မဟုတ် tag များကို လက်ခံသော ကွန်ပိုးနန့်များအတွက် `(lang) => ...` loader ကို ထောက်ပံ့ရန် သို့မဟုတ် `init(title, item_li)` တို့ကဲ့သို့သော in-place update handle များကို ပေးအပ်ရမည်၊ သီးခြား state များကို `setActive` ဖြင့် update ပြုလုပ်ပြီး ဘာသာစကားပြောင်းသည့်အခါ refresh မလုပ်ဘဲ တစ်ပြိုင်နက် ပြောင်းလဲကာ အသုံးပြုသူ၏ interaction state များကို ထိန်းသိမ်းထားရမည် (အသေးစိတ်အတွက် [ဘာသာစကားများနှင့် လက်စွဲစံချိန်စံညွှန်း](./i18n.md) ကို ကြည့်ပါ)။
- ကွန်ပိုးနန့်ကြား အမူခံမှုများကို relative path ဖြင့် တိုက်ရိုက် import လုပ်ပါ (ဥပမာ `import '../Btn/_.js'` သို့မဟုတ် `import scrollHide from '../scrollHide/_.js'`)၊ [dl.js](../../../pkg/cli/src/cmd/dl.js) နှင့် `webc add` သည် transitive dependency များကို အလိုအလျောက် resolve လုပ်ပေးမည်။

## 4. စတိုင်နှင့် အိုင်ကွန်ရေးသားခြင်း (`ui/<Comp>/_.styl`)

- [စတိုင်နှင့် seamless design စံချိန်စံညွှန်း](./styl.md) ကို လိုက်နာပြီး `Lg` variable token များနှင့် `Btn`/`Badge` class name များကို ဦးစားပေး ပြန်လည်အသုံးပြုရမည်၊ ကွန်ပိုးနန့်ကြား `@import` ပြုလုပ်ခြင်းကို တားမြစ်ထားသည်။

## 5. သီးခြား demo နှင့် လက်စွဲရေးသားခြင်း

- demo စံချိန်စံညွှန်းအတွက် [demo နှင့် debug လမ်းညွှန်](./demo.md) ကို ကြည့်ပါ၊ glossary နှင့် README စံချိန်စံညွှန်းအတွက် [ဘာသာစကားများနှင့် လက်စွဲစံချိန်စံညွှန်း](./i18n.md) ကို ကြည့်ပါ။

## 6. စမ်းသပ်ခြင်းနှင့် visual acceptance

1. [ui.component.test.js](../../../test/ui.component.test.js) တွင် အသစ်ထည့်သော ကွန်ပိုးနန့်အတွက် unit test များဖြည့်ပါ၊ `ui/` directory ထဲတွင် ဖြည့်စွက်ခြင်း/ဖျက်ခြင်း သို့မဟုတ် ကွန်ပိုးနန့်ကြား အမူခံမှုပြောင်းလဲမှုများ ရှိပါက [site.test.js](../../../test/site.test.js)၊ [dist.test.js](../../../test/dist.test.js) နှင့် [cli.test.js](../../../test/cli.test.js) တို့ကိုလည်း တစ်ပြိုင်နက် update ပြုလုပ်ပါ။
2. `bun test` ကို run လုပ်၍ ကွန်ပိုးနန့်၏ behavior များ၊ အဆင့်နှစ်တစ်ကြိမ် build (`dl` -> `pub`)၊ `add` dependency တပ်ဆင်ခြင်းနှင့် showcase site build တို့ကို စစ်ဆေးပါ။
3. `bun dev <Comp>` နှင့် `bun dev` များကို run လုပ်ပြီး browser တွင် `http://127.0.0.1:3000` ကို ဖွင့်ကာ desktop (`1280x800`) နှင့် mobile (`390x844`) များကို စစ်ဆေးပါ။

## 7. ပြန်လည်စစ်ဆေးခြင်းနှင့် ဘာသာစကားများစွာ translation

- [JS code စံချိန်စံညွှန်း](../../../skill/js.md) နှင့် [စတိုင်နှင့် seamless design စံချိန်စံညွှန်း](./styl.md) နှင့် နှိုင်းယှဉ်၍ ထပ်တလဲလဲ code များနှင့် class name တိုက်မိမှုများကို ပြန်လည်စစ်ဆေးပါ။
- Chinese လက်စွဲနှင့် glossary များကို final draft အဖြစ် အတည်ပြုပြီးနောက် `bun run tran` ကို run လုပ်၍ ကျန်ဘာသာစကားများအတွက် ဗားရှင်းများကို တစ်ပြိုင်နက် ဖန်တီးပါ။
