# ကွန်ပွန်နင့် ဖန်တီးလုပ်ငန်းစဉ်

လေးထပ် ပြန်အသုံးပြုနိုင်သော ကော်ပနင့်အဆောက်အအုံနှင့် ဖွံ့ဖြိုးရေးပိတ်လှည့်စနစ်။

## ၁။ အဆင့်ခွဲခြားခြင်းနှင့် အသုံးမျှဝေကုဒ် ပြန်သုံးခြင်း

- ပလက်ဖောင်း မူလစိတ်ကူးအဆင့် [pkg/](../../pkg/)：DOM မူလစိတ်ကူးများ၊ တုံ့ပြန်စနစ်၊ compiler နှင့် တည်ဆောက်ရေးကိရိယာများကို သိမ်းဆည်းထားပြီး မြင်ကွင်းအမြှုပ် သို့မဟုတ် လုပ်ငန်းလိုင်းကွဲများ မရေးပါ။
- သန့်စင်သော JS ကိရိယာအလွှာ（`ui/<name>/`၊ camelCase အမည်ပေးမှု၊ ဥပမာ [key](../../ui/key/)၊ [lazyMount](../../ui/lazyMount/)၊ [link](../../ui/link/)၊ [outTap](../../ui/outTap/)၊ [pjax](../../ui/pjax/)၊ [rx](../../ui/rx/)၊ [scrollHide](../../ui/scrollHide/)၊ [scrollSpy](../../ui/scrollSpy/)၊ [store](../../ui/store/)）：အစိတ်အပိုင်းများကြား ပြန်လည်အသုံးပြုနိုင်သော သန့်စင်သော JS လုပ်ဆောင်ချက်များနှင့် ကိရိယာ logic များကို သိမ်းဆည်းထားသည်။ `_.styl` နှင့် `demo/` မပါဝင်ဘဲ၊ ပထမတန်းစား မော်ဂျူးအဖြစ် `webc add`၊ CDN တစ်ဖိုင်တည်း တင်သွင်းမှုနှင့် ပြသဆိုက်「သန့်စင်သော JS ကိရိယာ」အမျိုးအစားပြခန်းတွင် ပါဝင်နိုင်သည်
- အခြေခံစတိုင်အစိတ်အပိုင်းအလွှာ (`style` class၊ CamelCase အမည်ပေးမှု): ဥပမာ [Lg](../../ui/Lg/) (ဒီဇိုင်းတိုကင်များနှင့် ဖန်ပစ္စည်းပုံစံ), [Bg](../../ui/Bg/) (အဆက်မပြတ် ကင်ဗာနောက်ခံ), [Btn](../../ui/Btn/) (တစ်သမတ်တည်း ခလုတ်စနစ်), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` တွင် JS export များ လုံးဝမရှိဘဲ ၎င်း၏ `_.styl` နှင့် အခြေခံစတိုင်အစိတ်အပိုင်းများ၏ side effect import များကိုသာ လုပ်ဆောင်သည်
- အပြန်အလှန်ဆက်သွယ်မှုနှင့် အကြောင်းအရာအစိတ်အပိုင်းအလွှာ（`ui` အမျိုးအစား၊ PascalCase အမည်ပေးမှု）：အခြေခံစတိုင်အစိတ်အပိုင်းများနှင့် သန့်စင်သော JS ကိရိယာမော်ဂျူးများကို ပြန်လည်အသုံးပြုပြီး၊ သန့်စင်သော function မount interface ကို ထုတ်ပေးကာ unmount handle သို့မဟုတ် ထိန်းချုပ်မှုစုကို ပြန်ပေးသည်（handle များစွာပါဝင်သော tuple တွင် `unmount` ကို နောက်ဆုံးတွင် ချထားပြီး၊ ၄ ခုနှင့်ထက်လွန်ပါက အမည်ပေးထားသော object ကို ပြန်ပေးသည်）
- ပြသဆိုက် တပ်ဆင်မှုအလွှာ [site/](../../site/)：စာမျက်နှာချိန်ညှိမှု [site.nt](../../site/site.nt)၊ Pug အရိုးစွန်းနှင့် အဝင် script များကို ထိန်းသိမ်းထားပြီး၊ ယေဘုယျအပြန်အလှန်ဆက်သွယ်မှုများ၊ မူလစည်းမျဉ်းများနှင့် စာစီစာကုံးပုံစံများအားလုံးကို `ui/` သို့မဟုတ် `pkg/` သို့ အောက်ခြေသို့ ဆင်းသက်ထားသည်
- မျှဝေသော ပြသမှုစာစီစာကုံးပုံစံ [ui/_demo/](../../ui/_demo/)：`_` နာမည်ရှေ့ဆက်ထားသော directory ကို အစိတ်အပိုင်း `demo/` များတွင် အများသုံး layout စတိုင်များ（ဥပမာ `.DemoRow`၊ `.DemoCol`၊ `.DemoMsg`）ကို ပြန်လည်အသုံးပြုရန်သာ အသုံးပြုပြီး၊ compile နှင့် ဖြန့်ဝေမှု လုပ်ငန်းစဉ်တွင် အညွန်းရှေ့ဆက်ထားသော directory များကို အလိုအလျောက် လျစ်လျူရှုသည်

## ၂။ Scaffolding နှင့် directory စီမံချက်

- သစ်တည်မည်မတိုင်မီ [ui/](../../ui/) တွင် ရှိနေပြီးသား ကော်ပိုနင့်များနှင့် [ကော်ပိုနင့်ညွှန်းကိန်း](./README.md#အတွင်းသွင်းကော်ပိုနင့်များ) ကို ဦးစွာသုံးသပ်ပါ၊ ပြန်လည်အသုံးပြုနိုင်သော အခြေခံစွမ်းဆောင်ရည်များကို ဦးစားပေးပြန်လည်အသုံးပြုခြင်း သို့မဟုတ် တိုးချဲ့အသုံးပြုပါ။
- command ကို run ပေးပြီး directory skeleton ကို ဖန်တီးပါ၊ ကွန်ပွန်နင့်နာမည်များကို PascalCase ဖြင့် အသုံးပြုပါ။

```sh
bun new Alert
```

- Directory structure သဘောတရား။
  - `ui/<Comp>/_.js`။ ကွန်ပွန်နင့် main entry
  - `ui/<Comp>/_.styl`။ ကွန်ပွန်နင့် style
  - `ui/<Comp>/demo/`：လွတ်လပ်စွာ ကြိုတင်ကြည့်ရှုနိုင်သည့် ဝင်ပေါက်နှင့် `demo/i18n/zh/_.nt` တွင် နမူနာ စာဝေါဟာများ（`dl`/`pub` နှင့် `add` တို့ကို အလိုအလျောက် လျစ်လျူရှုမည်）
  - `ui/<Comp>/i18n/zh/_.nt`：ကွန်ပိုးနင့် တရုတ်ဘာသာ စာဝေါဟာများ（ကွန်ပိုးနင့်ကိုယ်တိုင် အသုံးပြုသည့် စာသားများကိုသာ ထည့်သွင်းရမည်）
  - `ui/<Comp>/i18n/zh/README.md`：ကွန်ပိုးနင့် တရုတ်ဘာသာ ရှင်းလင်းချက် စာတမ်း
  - `ui/<Comp>/svg/`။ ကွန်ပွန်နင့်ယာကရန်သာ အသုံးပြုသော SVG icon များ（လိုအပ်ပါက ဖန်တီးပါ）

## ၃။ ကွန်ပွန်နင့် logic ရေးသားခြင်း（`ui/<Comp>/_.js`）

- ဖန်တီးရေးစတင်မီ [JS ကုဒ်စံဆောင်ရွက်ချက်](../../skill/js.md) ကို ကြည့်ပါ（မူပိုင် function တွင် `class` မပါ၊ arrow function အသုံးပြုခြင်း၊ `const` declaration များကို combine လုပ်ခြင်း၊ list variable များသည် `_li` နှင့်သိမ်းခြင်း၊ English comment）။
- နုဒ်များ၊ query များနှင့် သန့်စင်မှုများအားလုံးကို [dom](../../ui/dom/) (`../dom/_.js`) မှ primitive များအဖြစ် တစ်သမတ်တည်း တင်သွင်းသည်:
  - container နှင့် tag။ `$div`၊ `$b`၊ `$btn`၊ `$span`၊ `$a`၊ `$img`၊ `$scroll`၊ `$new`
  - operation နှင့် query：`$txt`、`$cls`、`$toggle`、`$attr`、`$get`、`$has`、`$find`、`$style`、`$add`、`$ins`、`$rm`、`$clear`
  - event နှင့် unmount：`$on`、`$esc`、`$root`、`$un`（unmount function များစွာကို စုစည်းပြီး idempotent cleanup ကို အာမခံမည်）
- `document.createElement` ကို တိုက်ရိုက် call မပြုလုပ်ရ။ dynamic list ၏ child node များကို သန့်စင်သို့မဟုတ် အစားထိုးရာတွင် `$rm` သို့မဟုတ် `$clear` ကို အသုံးပြုပြီး `.textContent = ''` ကို မှီခိုမှု မပြုလုပ်ရ။ browser နှင့် headless test environment တို့၏ behavior ကို တစ်သမတ်တည်း ဖြစ်စေရမည်။
- data interface ကို backend နှင့် decouple လုပ်ထားပြီး၊ data fetching နှင့် state callback များကို parameter မှတစ်ဆင့် ဝင်ရောက်ပေးရမည်။ ပြင်ပ list သို့မဟုတ် label များကို လက်ခံသည့် ကွန်ပိုးနင့်များသည် `(lang) => ...` loader ကို ထောက်ပံ့ရန် သို့မဟုတ် `setList`/`setLabels`/`setTitle` ကဲ့သို့သော in-place update handle များကို ပံ့ပိုးပေးရမည်။ ဘာသာပြောင်းလဲချက်တွင် refresh မရှိဘဲ sync လုပ်ပြီး အသုံးပြုသူ၏ interaction state ကို ထိန်းသိမ်းထားနိုင်ရမည်（အသေးစိတ်အတွက် [multilingual နှင့် documentation spec](./i18n.md) ကို ကြည့်ပါ）。
- ကွန်ပွန်နင့်ကြား dependency များကို relative path ဖြင့် တိုက်ရိုက် import လုပ်ပါ（ဥပမာ `import '../Btn/_.js'` သို့မဟုတ် `import scrollHide from '../scrollHide/_.js'`），[dl.js](../../pkg/cli/src/cmd/dl.js) နှင့် `webc add` သည် transitive dependency များကို အလိုအလျောက် resolve လုပ်ပေးသည်။

## ၄။ Style နှင့် icon ရေးသားခြင်း（`ui/<Comp>/_.styl`）

- [styling နှင့် seamless design spec](./styl.md) ကို လိုက်နာပြီး `Lg` variable token များနှင့် `Btn`/`Badge` class name များကို ဦးစားပေး ပြန်လည်အသုံးပြုရမည်။ ကွန်ပိုးနင့်များအကြား `@import` မပြုလုပ်ရ။

## ၅။ Stand-alone demo နှင့် documentation ရေးသားခြင်း

- Demo စံဆောင်ရွက်ချက်များကို [Demo နှင့် debugging guide](./demo.md) တွင်ကြည့်ပါ၊ translation entries နှင့် README စံဆောင်ရွက်ချက်များကို [multilingual နှင့် documentation စံဆောင်ရွက်ချက်](./i18n.md) တွင်ကြည့်ပါ။

## ၆။ Test နှင့် visual acceptance

1. [ui.components.test.js](../../test/ui.components.test.js) တွင် အသစ်ဖန်တီးသော ကွန်ပွန်နင့် unit test များထည့်ပါ။ `ui/` directory တွင် add/remove လုပ်ခြင်း သို့မဟုတ် ကွန်ပွန်နင့်ကြား dependency ပြောင်းလဲမှု သက်ဆိုင်ပါက [site.test.js](../../test/site.test.js)၊ [dist.test.js](../../test/dist.test.js) နှင့် [cli.test.js](../../test/cli.test.js) များကိုလည်း sync update လုပ်ပါ။
2. `bun test` ကို run လုပ်ပြီး ကွန်ပွန်နင့် behavior၊ two-step build（`dl` -> `pub`）、`add` dependency install နှင့် showcase site build များကိုစစ်ဆေးပါ။
3. `bun dev <Comp>` နှင့် `bun dev` ကို လုပ်ဆောင်ပြီး ဘရောက်ဇာတွင် `http://127.0.0.1:3000` ကို ဖွင့်ကာ ဒက်စ်တော့ပ်ပုံစံ (`1280x800`) နှင့် မိုဘိုင်းပုံစံ (`390x844`) တို့ကို စစ်ဆေးပါ။

## ၇။ ပြန်လည်စစ်ဆေးခြင်းနှင့် multilingual translation

- [JS ကုဒ်စံဆောင်ရွက်ချက်](../../skill/js.md) နှင့် [Style နှင့် seamless design စံဆောင်ရွက်ချက်](./styl.md) တို့နှင့်နှိုင်းယှဉ်ပြီး duplicate code နှင့် class name conflict များကိုပြန်လည်စစ်ဆေးပါ။
- Chinese documentation နှင့် translation entries များကို finalise ပြီးအောင်ပြေစစ်ပြီးနောက် `bun run tran` ကို run လုပ်ကာ ကျန်သော language version များကို sync generate လုပ်ပါ။
