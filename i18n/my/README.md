# webc

အလွန်သေးငယ်ပြီး framework မပါသော functional Web component system နှင့် build toolchain။

ကော်ပိုနန့်တစ်ခုစီကို သီးခြားဒိုင်ရက်တိုင်းတွင် ဆိုရစ်စ်၊ စတိုင်၊ ဘာသာစကားအများအပြားပါ စာလုံးများနှင့် ကြိုတင်ကြည့်ရှုမှုဝင်ပေါက်တို့ကို သိမ်းဆည်းထားသည်။ ဆောက်လုပ်မှုအဆင့်တွင် npm အမှီအခိုကင်းသော၊ တိုက်ရိုက်ဒေါင်းလုဒ်ပြုပြင်နိုင်သည့် သို့မဟုတ် အွန်လိုင်း URL မှ `import` လုပ်နိုင်သည့် မူလ ESM ထုတ်ကုန်များကို ထုတ်ယူနိုင်သည်။

[oxc-parser](https://www.npmjs.com/package/oxc-parser) ကို အခြေခံ၍ ကိုဒ်ပြောင်းသည့်အချိန်တွင် `$i18n` ခေါ်ဆိုမှုများကို နေရာအစဉ်အလိုက် အညွှန်းဖြင့် ဖတ်ရှုသည့် ဘာသာစကားပက်ကေ့ချ် ဝင်ရောက်မှုများအဖြစ် ပြန်လည်ရေးသားထားသဖြင့် ဘာသာစကားပြောင်းသည့်အခါ စာမျက်နှာကို ပြန်လည်တင်ဆက်စရာမလိုဘဲ အင်တာဖေ့စ်ရှိ စာသားများကို နေရာချက်ချင်း သက်သာပြန်လည်နိုင်သည်။

ဖော်ရွေသည့်ကာလတွင် component အလိုက် glossary များကို on-demand load ဖြင့်ထည့်သွင်းပြီး hot update ကိုထောက်ခံသည်။ သီးသန့် publish package နှင့် component demo များသည် component အလိုက် on-demand lazy load ဖြင့် သက်ဆိုင်သော language pack များကို load ဖြင့်ထည့်သွင်းသည်။ တစ်သမိုင်းတစ်ခုလုံး၏ ပင်မစာပေကို language အလိုက် content hash file အဖြစ် ပေါင်းစပ်ပြီး၊ object storage သို့ upload လုပ်ရန် သို့မဟုတ် local directory သို့ ရေးထည့်နိုင်သည်။

## ဖွံ့ဖြိုးရေး လမ်းညွှန်

- [Component ဖွံ့ဖြိုးရေး လိုလျက်](./dev.md)：layer ၄ ပြန်အသုံးပြုသော architecture၊ scaffold ဖန်တီးခြင်း၊ logic ရေးသားခြင်းနှင့် စိစစ်သတ်မှတ်ခြင်း လိုလျက်
- [Styling နှင့်
- [Demo ရေးသားခြင်းနှင့် debug လမ်းညွှန်](./demo.md)： backend မပါ preview၊ on-demand multilingual၊ hot update နှင့် browser acceptance checklist
- [Compile-time multilingual နှင့် documentation spec](./i18n.md)：term format၊ `$i18n` macro၊ dynamic data source reactive refresh နှင့် translation

## တပ်ဆင်ခြင်း

ကမ္ဘာလုံးဆိုင်ရာ command-line ကိရိယာကို တပ်ဆင်ရန် ([Bun](https://bun.sh/) ကို ဦးစွာ တပ်ဆင်ရမည်)။

```sh
bun i -g @webc.site/cli
```

ဤ repo ၏ source code development တွင် dependency များ install လုပ်ပြီးနောက် script ဖြင့် မြန်ဆန်စွာ run လုပ်နိုင်သည်：

```sh
bun i
bun dev
bun test
```

## အသုံးပြုခြင်း

ကော်ပိုနန့်တစ်ခု ဖန်တီးခြင်း၊ ဖော်ပြဆိုက်၏ ကြိုတင်ကြည့်ရှုမှုကို စတင်ခြင်း၊ သီးခြားကော်ပိုနန့်ပက်ကေ့ချ်ကို အဆင့်နှစ်ဆင့်ဖြင့် ဆောက်လုပ်ပြီး အသုံးပြုမည့်ပရောဂျက်သို့ ဒေါင်းလုဒ်ယူခြင်း။

```sh
# ကော်ပိုနန့်အသစ်အတွက် စတင်ဖွဲ့စည်းပုံ ဖန်တီးခြင်း
webc new Alert

# Component ပြသသည့် site preview ကို launch လုပ်ရန် (browser ဖြင့် http://127.0.0.1:3000 သို့ access လုပ်ပါ)
webc dev

# Component တစ်ခုတည်းကို isolated debug လုပ်ရန် (browser ဖြင့် http://127.0.0.1:3000 သို့ access လုပ်ပါ)
webc dev Copy

# build လုပ်ပြီး local preview တွင် သီးသန့် static display site ကို ကြည့်ရှုပါ (HTML + Islands + demo lazy load language pack)
webc site --preview

# ပထမအဆင့် — ဖတ်ရှုနိုင်ပြီး npm အမှီအခိုကင်းသော ဒေါင်းလုဒ်ယူနိုင်သည့် ကော်ပိုနန့်ကို dist/dl သို့ ဆောက်လုပ်ခြင်း
webc dl

# ဒုတိယအဆင့် — dist/dl မှ အွန်လိုင်း URL ကိုးကားမှုနှင့် npm ထုတ်ဝေမှုအတွက် အလွှာနှစ်လွှာပက်ကေ့ချ်ကို dist/pub သို့ ဆောက်လုပ်ခြင်း
webc pub

# CDN သို့မဟုတ် ဒေသဆိုင်ရာဒိုင်ရက်တိုင်းမှ npm အမှီအခိုကင်းဘဲ ကော်ပိုနန့်နှင့် ၎င်း၏အမှီအခိုများကို src/ui သို့ ဒေါင်းလုဒ်ယူခြင်း (package.json ကို မပြောင်းလဲ)
webc add Copy Toast -o src/ui
```

ဒုတိယအဆင့် တည်ဆောက်မှုရလဒ်များကိုလည်း ဘရောက်ဇာ သို့မဟုတ် ဖရန့်အင်းကုဒ်ထဲတွင် အွန်လိုင်း URL ဖြင့် တိုက်ရိုက်တင်သွင်းနိုင်သည် (စတိုင်သက်သက်အစိတ်အပိုင်းများကို ဘေးထွက်သက်ရောက်မှုအတွက်သာ တင်သွင်းသည်)：

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## ပက်ကေ့ချ်ဖွဲ့စည်းပုံ

- [@webc.site/cli](../../pkg/cli/)： command-line tool၊ scaffold၊ debug၊ translate၊ two-step build၊ zero npm download နှင့် static site packaging process များ ပေါင်းစပ်ပါဝင်သည်
- [@webc.site/compile](../../pkg/compile/)：`$i18n` AST compiler၊ import dependency scanner နှင့် `.nt` language package compile validator
- [@webc.site/i18n](../../pkg/i18n/)：multilingual state management၊ global cross-instance bus၊ cross-tab broadcast နှင့် runtime on-demand loader
- [@webc.site/rsbuild](../../pkg/rsbuild/)： Stylus validation၊ common bootstrap generator နှင့် `$i18n` compile transform ပေါင်းစပ်ထားသော [Rsbuild](https://rsbuild.dev/) plugin
- [@webc.site/site](../../pkg/site/)： Pug နှင့် zero-regex Markdown အပေါ်အခြေခံသော static site နှင့် demo sub-package engine (site map၊ RSS၊ RealFavicon နှင့် history timeline ပါဝင်သည်)

## ကော်ပိုနန့်ဒိုင်ရက်တိုင်း

- `ui/<module_name>/`：independent ဟု reference နှင့် download လုပ်နိုင်သော first-class module များလုံးကို [ui/](../../ui/) အောက်တွင် ချထားသည်：
  - JS သက်သက်ကိရိယာများ (ကလေးအက္ခာကင်မယ်ကိတ်နာမည်ပုံစံ၊ ဥပမာ [dom](../../ui/dom/)、[key](../../ui/key/)、[lazyMount](../../ui/lazyMount/)、[link](../../ui/link/)、[pjax](../../ui/pjax/)、[rx](../../ui/rx/)、[scrollHide](../../ui/scrollHide/)、[scrollSpy](../../ui/scrollSpy/)、[store](../../ui/store/) စသည်)：မူလအားဖြင့် `_.js` နှင့် `i18n/<ဘာသာစကား>/README.md` သာ ပါဝင်သည် (အပြန်အလှန်စမ်းသပ်ရန်လိုသော `dom` ကဲ့သို့သော မော်ဂျူးများတွင် `demo/` ကိုလည်း ထည့်သွင်းနိုင်သည်)၊ `_.styl` မပါဝင်
  - အခြေခံစတိုင်အစိတ်အပိုင်းများ (`style` အမျိုးအစား၊ ကြီးအက္ခာကင်မယ်ကိတ်နာမည်ပုံစံ)：`_.styl` နှင့် JS မည်သို့မှ မတင်ပြသော ဘေးထွက်သက်ရောက်မှုဝင်ပေါက် `_.js` (ကိုယ်ပိုင်စတိုင်နှင့် မှီခိုထားသော အခြေခံစတိုင်များကို တင်သွင်းသည်) သာ ပါဝင်ပြီး `import 'https://.../Load.js'` နည်းလမ်းဖြင့် တိုက်ရိုက်ရည်ညွှန်းနိုင်သည်
  - အပြန်အလှန်ပြသနှင့် စာမျက်နှာဖွဲ့စည်းမှုအစိတ်အပိုင်းများ (`ui` အမျိုးအစား၊ ကြီးအက္ခာကင်မယ်ကိတ်နာမည်ပုံစံ)：`_.js`、`_.styl`、`i18n/<ဘာသာစကား>/README.md` နှင့် `demo/` တို့ ပါဝင်ပြီး သက်သက်ဖန်ရှင် တပ်ဆင်ရေး interface ကို တင်ပြသည်
  - `i18n/<ဘာသာစကား>/_.nt` — တစ်လွှာတည်း flat key-value စာလုံးများဖြစ်ပြီး [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) template interpolation ကို ပံ့ပိုးသည်။
  - `demo/`။ သီးခြား preview ဝင်ရိုးနှင့် ပြသခြင်းအတွက် သီးသန့် `demo/i18n/<ဘာသာစကား>/_.nt` ဝေါဟာရများ၊ `dl`/`pub` ကော်ပွန်နစ်ပက်ကေ့ချ်များနှင့် အဓိကဝက်ဘ်ဆိုက် ဘာသာစကားပက်ကေ့ချ်များ build လုပ်သည့်အခါ အလိုအလျောက် သီးခြားထားပြီး အဓိကစာမျက်နှာထဲသို့ package မလုပ်ပါ
- `site/`။ ကော်ပွန်နစ်ပြသမှုဝက်ဘ်ဆိုက်၏ တပ်ဆင်ရေးအလွှာ၊ [site/](../../site/) ကို ကြည့်ပါ၊ [site.nt](../../site/site.nt) နှင့် Pug template များအပေါ် အခြေခံ၍ ဝက်ဘ်ဆိုက်တစ်ခုလုံး၏ အရိုးစွန့်နှင့် အပြန်အလှန်ဆက်သွယ်မှု အဆောင်များကို တပ်ဆင်သည်

## ပါဝင်ပေးထားသော ကော်ပိုနန့်များ

### Base styles

- [Badge](../../ui/Badge/)။ အရည်ပျော်သော မှန် badge တံဆိပ်
- [Bg](../../ui/Bg/)：မပြတ်သော အိမ်ခြင် soft-light canvas နောက်ခံ
- [Btn](../../ui/Btn/)：liquid glass တစ်ပြေးတည်း button system
- [DocGrid](../../ui/DocGrid/)။ 2-တန်းနှင့် 3-တန်း document grid layout style များ
- [Lg](../../ui/Lg/)：liquid glass base material နှင့် design tokens
- [Load](../../ui/Load/)：CSS သက်သက်ဖြင့် ဖန်တီးထားသော စက်ဝိုင်းပုံ လုပ်ဆောင်နေဆဲအန်နီမေးရှင်းနှင့် နေရာယူကွက်

### Interactive components

- [Back](../../ui/Back/)：စက်ဝိုင်း frosted-glass back button
- [Box](../../ui/Box/)：modal popup (overlay၊ close button နှင့် Esc close ပါဝင်သည်)
- [Captcha](../../ui/Captcha/)။ အမှီအခိုကင်းသော binary visual CAPTCHA နှင့် popup လုပ်ငန်းစဉ်
- [Card](../../ui/Card/)：seamless frosted-glass card နှင့် list
- [CmdTab](../../ui/CmdTab/)။ command line နှင့် install source tab များကို ပြောင်းလဲရန် container
- [Copy](../../ui/Copy/)：one-click copy icon button component (tooltip နှင့် auto-reset ပါဝင်သည်)
- [I18n](../../ui/I18n/)：multilingual switch button နှင့် virtual-scroll select popup
- [Input](../../ui/Input/)။ float label အရည်ပျော်သော မှန် input box (RTL နှင့် error state ကို ထောက်ပံ့သည်)
- [Menu](../../ui/Menu/)။ မှန်အရိပ် ဘေးဘား နှင်းလမ်းညွှန် မီနူး
- [Nav](../../ui/Nav/)：သတိပတ် floating sticky navigation bar
- [NavMenu](../../ui/NavMenu/)။ responsive top navigation bar နှင့် mobile drawer menu
- [Pop](../../ui/Pop/)：ငယ်စိတ်ငယ်သား glassmorphism floating tooltip component
- [Scroll](../../ui/Scroll/)：ငယ်စိတ်ငယ်သား virtual overlay scrollbar container
- [Search](../../ui/Search/)：global command palette search component (language switch ဖြင့် refresh မလိုဘဲ update လုပ်နိုင်သည်)
- [Select](../../ui/Select/)：liquid glass dropdown selector (dynamic option refresh ပါဝင်သည်)
- [Side](../../ui/Side/)။ ဘယ်/ညာသို့ ဖွင့်ထွက်သော frosted glass drawer panel
- [Tab](../../ui/Tab/)။ tab ပြောင်းလဲသည့် ကော်ပွန်နစ် (seamless concave corners၊ tab update နှင့် persistence ကို ထောက်ပံ့သည်)
- [Timeline](../../ui/Timeline/)။ နှစ်အလိုက် အုပ်စုခွဲထားသော blog timeline sidebar နှင့် mobile drawer
- [Toast](../../ui/Toast/)：stacked lightweight message notification bar (normal နှင့် error state ပါဝင်သည်)
- [Toc](../../ui/Toc/)။ စာသား scroll လုပ်သည့်အခါ highlight ဖြစ်သော floating table of contents panel

### Content & typography

- [Code](../../ui/Code/)：light code display container နှင့် one-click copy
- [H1](../../ui/H1/)：အလယ်တွင်ရှိသော metal gradient heading
- [Md](../../ui/Md/)။ ပေါ့ပါးပြီး ဘေးကင်းသော Markdown rendering ကော်ပွန်နစ် (hydrated code block copy button ပါဝင်သည်)
- [O](../../ui/O/)：အပြာ စက်ဝိုင်းလိပ် section sub-heading

### Pure JS utilities

- [key](../../ui/key/)：keyboard input state detection နှင့် accessibility trigger
- [lazyMount](../../ui/lazyMount/)။ viewport ကြား lazy mount သော အသုံးအစားများသည့် demo များ သို့မဟုတ် module များ
- [link](../../ui/link/)။ same-origin link များကို ဟန့်တားခြင်းနှင့် external link များကို `_blank` အဖြစ် အမှတ်အသားပြုခြင်း
- [markdown](../../ui/markdown/)။ zero-regex state machine Markdown parser နှင့် security filter
- [math](../../ui/math/)။ လိုအပ်သည့်အခါသာ load လုပ်သော zero-regex TeX မှ MathML သို့ compiler
- [outTap](../../ui/outTap/)：element အပြင်ဘက် click listener
- [pjax](../../ui/pjax/)။ စာမျက်နှာတစ်ခုလုံး refresh မရှိဘဲ main area ကို ချောမွေ့စွာ ပြောင်းလဲသည့် switcher
- [rx](../../ui/rx/)：minimal reactive value container နှင့် derived subscription
- [scrollHide](../../ui/scrollHide/)：scroll down လျှင် hide၊ scroll up လျှင် show
- [scrollSpy](../../ui/scrollSpy/)။ document heading များ၏ နေရာကို scroll ပြောင်းလဲမှုကို လေ့လာခြင်း
- [store](../../ui/store/)：ဒေသအရ အမြဲတည်တံ့ key-value ဖတ်/ရေး

## Test နှင့် verification

Repo root directory တွင် `bun test` ကို run လုပ်လျှင် full test suite ကို run လုပ်နိုင်ပြီး၊ coverage များ：

- `$i18n` compile-time rewrite၊ dependency scanning၊ `demo/` ဝေါဟာရ နယ်နိမိတ် သီးခြားထားခြင်းနှင့် `.nt` ချစ်ဆေး
- headless component runtime၊ zero-regex Markdown/MathML parser နှင့် multi-language real-time ပြောင်းလဲခြင်း
- two-step distribution build (`dl` -> `pub` -> `add`)၊ CLI workflow နှင့် standalone static showcase site build

## ဘာသာပြန်ခြင်း ကိန်းရှင်များ

`webc tran` ကို အကောင်အထည်ဖော်ခြင်း သို့မဟုတ် ဆောက်လုပ်မှု command တွင် `--tran` ကို ထည့်သွင်းခြင်းဖြင့် [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) မှတစ်ဆင့် `.nt` စာလုံးများနှင့် စာတမ်းများကို ဘာသာပြန်နိုင်သည်။

Repo root directory တွင် [i18n.nt](../../i18n.nt) sample：

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir` — စာရွက်စာတမ်းရှာဖွေ၍ ဘာသာပြန်မည့် ဒိုင်ရက်တိုင်း wildcard။
- `from` — မူလဘာသာစကား code။
- `to` — ရည်ရွယ်ဘာသာစကား code များ၏ စာရင်းဖြစ်ပြီး ဖော်ပြထားခြင်းမရှိပါက ကိရိယာတွင် အတွင်းသွင်းထားသော ရည်ရွယ်ဘာသာစကားအားလုံးသို့ ဘာသာပြန်မည်။

ပက်ကေ့ခ်ျခွဲတစ်ခုစီ၏ အင်တာဖေ့စ်ရှင်းလင်းချက်များနှင့် ကွန်မန်းလိုင်း ပါရာမီတာစာရင်း အပြည့်အစုံအတွက် [CLI စာတမ်း](../../pkg/cli/i18n/zh/README.md) ကို ကြည့်ပါ။
