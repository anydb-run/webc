# @webc.site/cli

`webc` command-line tool၊ ကွန်ပုန့် scaffold ဖွဲ့ခြင်း၊ hot-update debug၊ အဆင့်နှစ်သင့် independent Web component build၊ Git နှင့် relative-path symlink အခြေခံ ကွန်ပုန့် sync၊ multilingual translation compile နှင့် static showcase site build တို့ကို ဆောင်ရွက်သည်။

ဘီလ်ဒ် စကရစ်ပျက်များသည် `@webc.site/site` ကိုတစ်ကြားဖြင့် ဆိုက်တ့် အင်တာဖိတ်ကို အသုံးပြုပါသည်။ ပရောဂျ့် စစ်ဆေးမှု ကွင်ဖီဂျေးရှင်းကို `@webc.site/cli/knip.js` မှ ထည့်သွင်းခေါ်ယူပါသည်။

## Install

global CLI tool ကို install ပါ (မိန့် [Bun](https://bun.sh/) ကို အရင် install လုပ်ထားရမည်)။

```sh
bun i -g @webc.site/cli
```

## Usage

component တစ်ခုကို create လုပ်ပြီး preview ဖြင့်ကြည့်ရှုခြင်း သို့မဟုတ် full showcase site ကို ဖန်တီးခြင်း။

```sh
# ui/Alert နောက်တွင် ကွန်ပေါင်းနင့်၊ style၊ term နှင့် demo template တို့ကို ဖန်တီးသည်
webc new Alert

# library showcase site အတွက် dev server ကို စတင်ပါ
webc dev

# ကွန်ပူန်နင့်တစ်ခုတည်းအတွက် ဒီဘဂျ်ဆာဗာကို စတင်ခြင်း
webc dev Copy
```

အဆင့်နှစ်သင့် independent component build၊ သို့မဟုတ် မိခင် directory တွင် ရှိ `webc` repo မှ symlink component sync လုပ်ခြင်း။

```sh
# ပထမအဆင့်: ui/ ကို အဖတ်ရလွယ်ကူ၊ relative path၊ လိုအပ်သော အပြင်ဘက် မီရီန်စင်ဆီအာစီများ ထားရှိသော ဒေါင်းလုဒ်ယူနိုင်သော ကွန်ပွန်နင့်များအဖြစ် ပြောင်းလဲရန် (dist/dl)
webc dl

# အဆင့်၂: `dist/dl` မှ CDN/npm publish အတွက် minified နှင့် online URL import နိုင်သော build output ဖန်တီးပါ (`dist/pub`)
webc pub

# မိခင် directory တွင် ../webc ကို clone သို့မဟုတ် update လုပ်ပြီး၊ project references များကို scan ဖြေကာ ကွန်ပုန့်နှင့် ၎င်း transitive dependencies များကို ext/webc သို့ symlink ချိတ်ဆက်သည်
webc add

# သတ်မှတ်ထားသော ကွန်ပုန့်များကို ရည်ရွယ်၍ symlink ချိတ်ဆက်ခြင်း၊ သို့မဟုတ် git pull ကို skip လုပ်ပြီး local repo ကို reuse လုပ်ခြင်း
webc add Copy --no-pull
```

translation လုပ်ပြီး display site သို့မဟုတ် language pack build လုပ်သည်：

```sh
# `.nt` syntax ကို validate လုပ်ပြီး `@i18n.site/sdk` ဖြင့် incremental translation ကို ဆောင်ရွက်ပါ
webc tran

# ဘာသာစကားပက်များကို dist/i18n သို့သာ ကွမ်ပိုင်းခြင်း
webc i18n

# ဆတစ်တစ်ဦဒ် ဆိုက်တ့်ကို build လုပ်ပြီး preview ကြည့်ရှုရန်
webc site --preview
```

## ကွန်မန်းလိုင်း ပါရာမီတာများ

### ဆိုက်တ့် ထုတ်လုပ်ရန်

```sh
webc init demo --pages home,doc,blog,about
cd demo
bun install
bun run add
bun run check
bun run build
```

`--local /path/to/webc` သုံးသဖြင့် လောကယ် ကိရိယာပွင့်ကို ချိတ်ဆက်ပါ။ ကွန်ပွန်နင့်များကို အတူတူ source code ထဲကနေ symlink ပါ။ offline ဖစ်နေချိန်မှာ `bun run add --no-pull` ကို run လုပ်ပါ။ ကွန်ပွန်နင့် စာရင်းနဲ့ အသေးစိတ် ပေ့ချ်လိုရင် `--pages` ထဲမှာ `ui` ထည့်ပါ။ သစ်လွှာ ကွန်ပွန်နင့်များသည် မူလအတိုင်း draft ဖစ်ပါသည်၊ `webc dev Alert` ဖင့် အရင်သုံးပြီး debug လုပ်နိုင်ပါသည်။

### `new <name>`

စတင်စာလုံးက scaffold အမျိုးအစားကို ဆုံးဖြတ်သည်။ ရှိပြီးသား folder ကို overwrite မည်မဟုတ်ပါ။

- `webc new motionCurve` သည် camelCase naming ကို အသုံးပြုပြီး pure script entry `_.js` နှင့် release မရသေးသော `i18n/<from>/README.md` ကို ဖန်တီးပေးသည်။
- `webc new Alert` သည် PascalCase naming ကို အသုံးပြုပြီး component entry၊ style၊ documentation၊ component glossary entry နှင့် standalone demo ကို ဖန်တီးပေးသည်။

- `<name>`: မဖြစ်မနေ positional argument၊ component အမည်
- `--ui-dir`：ကွန်ပိုနင့်လိုင်ဘရာရီ၏ အမြစ်ဒိုင်ရက်တိုရီ၊ ပုံမှန်အားဖြင့် `ui`
- `--from`：ရင်းမြစ်ဘာသာစကား၊ ပုံမှန်အားဖြင့် ဆိုက်၏ `from` ကို အသုံးပြုမည်၊ ချိန်ညှိထားခြင်းမရှိပါက `zh` ကို အသုံးပြုမည်
- `--cat`：`site/compGroup.js` ထဲသို့ ခွဲအမျိုးအစားအမည်ကို ရေးသားသွင်းသည်။ ပုံမှန်အားဖြင့် camelCase utility များကို `cat_js` သို့၊ PascalCase component များကို `cat_ui` သို့ ခွဲဝေသတ်မှတ်သည်။ `.api` adapter များသည် အမည်တူ component နှင့်အတူ ခွဲဝေခံရသည်။

### `check`

`webc check` နှင့် commit hook တို့သည် style unit များ၊ code standard များ၊ component dependency များ၊ soft link များနှင့် Knip check များကို အတူအပ်အသုံးပြုသည်။ Component showcase site သည် public component များနှင့် ၎င်းတို့၏ demo များက draft များကို မှီခိုထားသည်ဖြစ်မဟုတ် စစ်ဆေးမည်။ Component အသစ်ဖန်တီးခြင်းနှင့် စစ်ဆေးခြင်းတို့တွင် `site/compGroup.js` ထဲမှ `GROUP_LI` array ကို ဖတ်ရှုမည်ဖြစ်ပြီး၊ comment ထဲရှိ အမည်များကို မှတ်ပုံတင်မှုအဖြစ် မစုနစ်ပေ။

- `import-cycle` သည် static import နှင့် re-export များကြောင့် ဖြစ်ပေါ်သော closed loop များကို စာရင်းပြဦးသည်။ Dynamic import များ၊ `require` call များနှင့် source text သို့မဟုတ် address ပေါ်မူတည်၍ ဖတ်ရှုသော resource များကို စစ်ဆေးမှုတွင် ထည့်သွင်းမစဉ်းစားပေ။
- `import-layer` သည် cross-layer reference များကို ညွှန်ပြသည်။ Component များသည် site၊ backend သို့မဟုတ် build tool များကို reference မပြုနိုင်၊ site များသည် backend ကို တိုက်ရိုက် reference မပြုနိုင်၊ tool package များသည် site project သို့မဟုတ် backend ကို reference မပြုနိုင်။ Dynamic import များလည်း ဤ boundary များကို လိုက်နာရမည်။

ပရောဂျက်ရင်းမြစ်ဒိုင်ရက်တိုရှိ `knip.config.js` သည် `@webc.site/cli/knip.js` မှ မျှဝေထားသော ချိန်ညှိမှုများကို ဝင်ရောက်ခေါ်ယူသည်။ `siteKnip(import.meta.dirname)` သည် တကယ်တမ်းတည်ရှိသော ဆောက်လုပ်မှုဝင်ပေါက်များနှင့် လမ်းကြောင်းဖွင့်ထားသော မြင်ကွင်းများကို မှတ်ပုံတင်သည်။ Knip သည် `package.json` ရှိ `bun test` မှတစ်ဆင့် စမ်းသပ်မှုများကို ခွဲခြားသိမြင်သည်။ ကော်ပိုနင့်များကို ပြသရန်ဖွင့်ထားပြီးနောက်မှသာ ကော်ပိုနင့်များနှင့် ဖော်ပြချက်ဝင်ပေါက်များကို သီးခြားမော်ဂျူးများအဖြစ် စာရင်းပြုစုသည်။ ကူညီစန်းဖန်ရှင်များတွင်မူ တကယ်ခေါ်ဆိုသူ ရှိနေရန်လိုအပ်ဆဲဖြစ်သည်။

### `dev [comp]`

ကွန်ပွန်နင့် တစ်ခုတည်း isolated debug သို့မဟုတ် showcase site development server ကို စတင်ပါ။ `--from` မပို့လျှင် ဆိုက်တ့် source language ကို အတူအဆက် အသုံးပြုပါ၊ standalone ကွန်ပွန်နင့် library သည် မူလအတိုင်း `zh` ကို အသုံးပြုပါသည်။

- `[comp]`: optional component အမည်၊ မဖော်ပြပါက full site showcase service ကို စတင်မည်
- `--ui-dir`：ကွန်ပိုနင့်လိုင်ဘရာရီ၏ အမြစ်ဒိုင်ရက်တိုရီ၊ ပုံမှန်အားဖြင့် `ui` ဖြစ်သည်
- `--site-dir`：စာမျက်နှာ၏ဆော့စ်ကုဒ်ဒိုင်ရက်တိုရီ၊ ပုံမှန်တန်ဖိုး `site`
- `--conf, -c`：site config file path၊ default တွင် `<site-dir>/site.nt` ကို ဖတ်သည်
- `--from`：ရင်းမြစ်ဘာသာစကား၊ ပုံမှန်အားဖြင့် ဆိုက်၏ `from` ကို အသုံးပြုမည်၊ ချိန်ညှိထားခြင်းမရှိပါက `zh` ကို အသုံးပြုမည်
- `--port`- Web ဒီဘဂျ်ပေါ်တ်၊ ဖိသိပ်အခြေ `3000`
- `--host`：နားထောင်မည့် ဟိုက်စ်အက်ဒရက်စ်၊ ပုံမှန်အားဖြင့် `127.0.0.1`

### `dl`

source language ၏ `i18n/<from>/README.md` အရ ပြန်ပေးမှု အခြေအနေကို ဆုံးဖြတ်ပါ။ `publish: false` ဖစ်သော ကွန်ပွန်နင့်များ သက်လုဒ် ပေ့ချ်ထဲ မဝင်ပါ။ ပေါင်းပေါင်း ကွန်ပွန်နင့်များက draft ကို တိုက်ရိုက် သို့မဟုတ် အပြည့်အဆက် မီရီန်စင်ဆီအာစီ ရှိလျှင်၊ command သည် output directory ကို clean လုပ်ခြင်း မတိုင်မီ error ပြမည်ဖြစ်ပြီး မီရီန်စင်ဆီအာစီ အလျှောက် chain ကို ပြသပါမည်။

ပြန်ပေးနိုင်သော ကွန်ပွန်နင့်များကို အဖတ်ရလွယ်၊ လိုအပ်သော အပြင်ဘက် မီရီန်စင်ဆီအာစီများ ထားရှိသော standalone ESM directory များအဖြစ် ပြောင်းလဲပါ (`<Comp>/_.js`၊ `<Comp>/_.css`၊ `<Comp>/i18n/<lang>.js`၊ မျှဝေ runtime `_/` နဲ့ `manifest.json`)။

- `--ui-dir`：ကွန်ပိုနင့်လိုင်ဘရေရီ၏ အမြစ်ဒိုင်ရက်တိုရီ၊ ပုံမှန်အားဖြင့် `ui`
- `--from`：ရင်းမြစ်ဘာသာစကား၊ ပုံမှန်အားဖြင့် ဆိုက်၏ `from` ကို အသုံးပြုမည်၊ ချိန်ညှိထားခြင်းမရှိပါက `zh` ကို အသုံးပြုမည်
- `--out`：အထွက်ဒိုင်ရက်တိုရီ၊ ပုံမှန်အားဖြင့် `dist/dl`
- `--tran`: build မဖြစ်မီ `tran` incremental translation ကို အရင် run ပါ၊ default `false`

### `pub`

`dl/manifest.json` ၏ ဖိုင်အမည်များနဲ့ checksum များအရ သက်လုဒ် ပေ့ချ်ကို ဖတ်ပါ၊ manifest ထဲမပါသော ဖိုင်များကို မျှောင့်ပါ။ ဖိုင် ပျောက်၊ path မမှန်၊ သို့မဟုတ် checksum မကိုက်ညီလျှင် နားလည်ပါ။ root directory ထဲမှာ compressed `<Comp>.js` (inlined CSS၊ duplicate ဖယ်ပြီး split လုပ်ထားသော `svg/<hash>.js`၊ single component directory `i18n/<Comp>/<lang>.js`) နဲ့ `dl/` subdirectory ပါဝင်သော two-layer ပြန်ပေးမှု ပေ့ချ်ကို ထုတ်လုပ်ပါ။

- `--dl`: အဆင့်၁ build output directory၊ default `dist/dl`
- --out: ပရိုဂရမ်ထုတ်ဝေမှုအတွက် အထွက်ဒိုင်ရက်တိုရီ၊ ပုံမှန်တန်ဖိုးမှာ dist/pub ဖြစ်သည်
- `--name`: ဖန်တီးမည့် `package.json` package အမည်၊ default `@webc.site/ui`
- `--ver`: package version ကို သတ်မှတ်ပါ၊ မဖော်ပြပါက လက်ရှိလုပ်ငန်းဒိုင်ရက်တိုင်း၏ `package.json` ကို ဖတ်ရှုပြီး `0.1.0` သို့ ပြန်လည်သတ်မှတ်မည်

### `add [comp..]`

အိမ်ရှင်ပရောဂျက်၏ မိဘဒိုင်ရက်တိုတွင် `webc` ရီပိုစီတိုရီကို အလိုအလျောက် ကုလုံးယူသည် သို့မဟုတ် အမြန်ဆန်းသစ်ဆွဲယူသည် (ပုံမှန် `../webc`)။ ပရောဂျက်၏ ဆိုဒ်ကုဒ်၊ ချိန်ညှိထားသော စတိုင်များနှင့် ဖွင့်ထားသော အတွင်းပိုင်းမြင်ကွင်းများကို စစ်ဆေးပြီး လိုအပ်သော ကော်ပိုနင့်များနှင့် ၎င်းတို့၏ လိုက်ပါမှုများကို အနီးကပ်လမ်းကြောင်းဖြင့် `site.nt` ရှိ `ext` ဒိုင်ရက်တိုသို့ ဆော့ဖ်လင့်ခ်ဖန်တီးသည်။ ဆော့ဖ်လင့်ခ်များကို သန့်စင်ရာတွင်လည်း အလားတူဝင်ပေါက်အစုကို အသုံးပြုသည်။ လုပ်ငန်းနယ်ပယ်တွင် မတင်သွင်းရသေးသော ပြောင်းလဲမှုများရှိပါက ဆွဲယူခြင်းကို လျစ်လျူရှုမည်။ ဆွဲယူမှုမအောင်မြင်ပါက အမှားပြသမည်ဖြစ်ပြီး `--no-pull` ဖြင့် ဒေသတွင်းကူးယူထားသောဗားရှင်းကို ရှင်းလင်းစွာ ရွေးချယ်နိုင်သည်။

- `[comp..]` - optional positional argument။ ပေးမထားပါက project references များကို auto scan လုပ်ပြီး၊ ပေးထားပါက သတ်မှတ်ထားသော ကွန်ပုန့်နှင့် ၎င်း transitive dependencies အတိုင်း symlink ချိတ်ဆက်သည်
- `--ext, --out`：ပစ်မှတ်ဒိုင်ရက်တို၊ ဆိုက်၏ `ext` ကို အစားထိုးမည်၊ ချိန်ညှိထားခြင်းမရှိပါက `ext/webc` ကို အသုံးပြုမည်
- `--from` - local `ui` directory ကို တိုက်ရိုက် သတ်မှတ်ခြင်း၊ `git clone` နှင့် `git pull` တို့ကို skip
- `--repo` ကို `webc` ကို clone လုပ်တဲ့အခါ အသုံးပြုမယ့် Git repository address၊ default မှာ `https://atomgit.com/anydb/webc.git`
- `--site-dir` ကို built-in view တွေကို enable လုပ်ထားတဲ့ site config နဲ့ entry directory ကို scan လုပ်တဲ့အတွက် အသုံးပြုတယ်၊ default မှာ `site`
- `--pull` / `--no-pull` ကို parent directory မှာ `webc` repo ရှိပြီးသားဆိုရင် `git pull` လုပ်မလား၊ default မှာ `true`
- `--list` ကို soft link ထားပြီးတဲ့ component တွေနဲ့ status တွေကို list လုပ်ရန်
- `--check` ကို dangling, error, conflict soft link တွေရှိမရှိ verify လုပ်ပြီး၊ anomaly ရှိရင် non-zero status နဲ့ exit လုပ်မယ်
- `--prune` ကို project source code သို့မဟုတ် transitive dependency မှာတော့ reference မပြန်တော့တဲ့ soft link တွေကို clean up လုပ်ရန်

ပေါင်းစပ်ဘာသာစကားများအသုံးပြုသော component တွေသည် relative import အသုံးပြု၍ `$i18n/_.js` ကို dependency ဟု သတ်မှတ်သည်။ `webc dl` သည် component entry၊ entry မှ ခေါ်ဆိုသော auxiliary JS module များနှင့် `default.js` အတွင်းရှိ `$i18n` macro များကို compile လုပ်ပေးသည်။ `webc add` သည် module ထိုနှင့် ၎င်း၏ transitive dependency များကို အလိုအလျောက် ချိတ်ဆက်ပေးသည်၊ တစ်သီးချေ ချိတ်ဆက်လိုပါက `webc add '$i18n'` ကိုအသုံးပြုပြီး၊ CDN သို့ publish ဖြန့်လိုက်လျှင် `$i18n.js` နှင့် ညီမျှသည်။

### `site [mode]`

`webc site app`၊ `webc site page` သို့မဟုတ် `webc site s3` ကိုသုံး၍ build mode ရွေးချယ်ပါ။ ထည့်မလျှင် `page` ကို build လုပ်မည်။ Repo ထဲတွင် `bun site` ကို `webc site` နှင့် ချိုးဖြင့် သုံးနိုင်သည်။

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev.html
    zh/doc/dev.md
    llms.txt
    zh/llms.txt
    sitemap.xml
    zh/sitemap.xml.gz
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
```

- `app` သည် mobile WebView အတွက် ကိုက်ညီသည်။ Entry က `#/zh/doc/dev` ပုံစံ route သုံးသည်။ Page data၊ demo၊ glossary နှင့် code dependency များကို JS တစ်ခုတည်းထဲ package လုပ်ထားသည်။ Style များကို package ထဲတွင် embed လုပ်ပြီး system font သုံးသည်။ Business API များကို app က ကိုယ်တိုင် supply လုပ်မည်။
- `page` သည် `page/` တစ်ခုလုံးကို ဆိုက်တ့် root directory ထဲ deploy လုပ်ပါ။ server သည် `/zh/doc/dev` ကို `/zh/doc/dev.html` ဘက်သို့ map လုပ်ရပါမည်။ ဆိုက်ထဲက လမ်းကြောင်းများက လိုအပ်ချိန်အရ JSON ကို ဖုတ်ပါ။ 404၊ RSS၊ sitemap နဲ့ icon များကို ထားရှိပါ။ ကွန်ပွန်နင့် အပြည့်အဆက် enable လုပ်ထားပြီး ပြန်ပေးနိုင်သော ကွန်ပွန်နင့် ရှိမှသာ `/c/` ကွန်ပွန်နင့် ပေ့ချ်ကို ထုတ်လုပ်ပါ။
- `s3` သည် မီမိုရီထဲတွင်သာ တည်ဆောက်သည်။ resource domain သည် hashed resource များနှင့် `<hash>.md` body ကို ဖြည့်တင်ပေးပြီး၊ main site သည် web page၊ index နှင့် sitemap ကို ဖြည့်တင်ပေးသည်။ resource domain တွင် main site ၏ cross-origin ဖတ်ရှုမှုကို ချစ်ရမည်။ homepage သည် `index.html` ကို အသုံးပြုပြီး၊ အခြား page များသည် `zh`၊ `zh/doc/dev` စသည့် object key များကို တိုက်ရိုက်အသုံးပြုသည်။ မဟာမင်းအရင် link `/zh/` သည် 301 ဖြင့် `/zh` သို့ redirect လုပ်ပြီး query parameters ကို ထိန်းသိမ်းသည်။

online mode နှစ်မျိုးလုံးသည် site root directory တွင် [llms.txt](https://llmstxt.org/) နှင့် `sitemap.xml` ကို publish လုပ်သည်။ model သည် `/llms.txt` မှ ဘာသာစကားကို ရွေးချယ်ပြီး၊ `/zh/llms.txt` မှ သက်ဆိုင်ရာ Markdown content ကို ရှာဖွေသည်။ search engine သည် `/sitemap.xml` ကို submit ရုံပါပဲ၊ ၎င်းသည် ဘာသာစကားတစ်ခုစီ၏ gzip shard များကို စာရင်းပြမည်။ `page` ၏ content address သည် `/zh/doc/dev.md` ပုံစံဖြစ်ပြီး၊ `s3` ၏ content address သည် `s3.prefix` နှင့် filename ဖြင့် ပေါင်းစပ်ဖွဲ့စည်းသည်။ content ကို လွတ်လပ်စွာ ဖတ်ရှုနိုင်ရန် သေချာစေပါ။

ထုတ်ဝေမှုဆက်တင်ချက်များကို `site/site.nt` ထဲရေးပါ။ ၎င်းတွင် `url` ကို canonical လိပ်စာနှင့် သဲဇင်းကတ်ထဲက absolute ချိတ်ဆက်မှုများ ထုတ်လုပ်ရန် သုံးသည်။

```nt
url: https://webc.site
out: dist/site
from: zh

lang:
  default: en
  order:
    - en
    - zh

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` သည် `page` နှင့် `app` ၏ output root directory ကို specify လုပ်သည်။ `from` သည် pages scan လုပ်ခြင်းနှင့် translation လုပ်ခြင်းတွင် သုံးမည့် source language ကို specify လုပ်သည်။
- `lang.default` ဆိုတာ visitor language မကိုက်ညီလိုက်တဲ့အခါ သုံးသော language ဖြစ်ပြီး၊ default က `en` ဖြစ်ကာ site က support လုပ်သော language တစ်ခုဖြစ်ရမည်။ `lang.order` သည် language menu priority order ကို specify လုပ်သည်။
- ထုတ်ဝေပြီးသော စာမျက်နှာများ၏ ပြန်ဆိုချက် မရှိ၊ ဖုလ် သို့မဟုတ် draft ဟု ဆိုက်ထားပါက၊ build တစ်ကြိမ်တွင် ဖုန်းရှာသော project များအားလုံးကို တစ်ခါတည်း စာရင်းတင်ပြီး၊ မတိုင်မီအကြိမ် ထုတ်ဝေထားသော output ဒိုက်ထရီကို ထိန်းသိမ်းသည်။
- `page.prefix` က resource path ကို ဆိုလိုသည်၊ default သည် `/a/` ဖြစ်သည်။ `/static/` သို့ ပြောင်းလျှင် resource များကို `page/static/` တွင်လည်း ရေးမည်။
- `s3.prefix` တွင် independent resource domain နှင့် path ကို ဖြည့်ပါ။ Publish ဖြစ်တိုင်း example domain ကို ပြောင်းလဲပါ။ `s3.extensionless` ကို `false` ဖြစ်အောင် set လျှင် file extension များကို မူရင်းအတိုင်း ထိန်းသိမ်းမည်။
- `page` ၌ `cdn_out` ကို သတ်မှတ်ပြီး သီးခြား resource output directory ကို သတ်မှတ်နိုင်ပါသည်။ output directory သည် working directory ဘက်ကနေ resolve လုပ်ပါ။ သီးသန့် directory ကို အသုံးပြုပါ၊ build အောင်မြင်လျှင် အားလုံးကို လဲလှယ်ပါမည်။
- Top-level တွင် `tran: true` set လုပ်လျှင် local build မတိုင်ခင် incremental translation ကို run လုပ်နိုင်သည်။ S3 mode သည် existing translations များကို read လုပ်သည့်အထိသာ ဖြစ်သည်။

`publish.js` နှင့် `site.nt` သည် တူညီသော directory တွင် ရှိပြီး build လုပ်ချိန်တွင် load လုပ်ပါသည်။ အောက်ပါ ဥပမာသည် Page ကို dependencies bundle လုပ်စေပြီး S3 ကို jsDelivr မှ သတ်မှတ်ထားသော version ရှိ `lang` ကို load စေပါသည်။ အကယ်၍ Page သည်လည်း တူညီသော mapping ကို အသုံးပြုပါက export object တွင် `page: { importmap }` ကို ထည့်ပါ။

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- `importmap` ၏ key များက module များကို exact match လုပ်နိုင်သည်၊ `/` နှင့် ပြီးသော package prefix များကို sub-path match လုပ်ရန် သုံးနိုင်သည်။ Prefix mapping value များလည်း `/` ဖြင့် ပြီးရမည်။ Mapping ကို ထပ်မလျှင် local dependency ကို package လုပ်မည်။ App က dependency များကို အမြဲ package လုပ်သည်။
- `publish.js` ၌ `s3.publish(assets, pages)` ကို ကွာတ်သတ်ပါ။ ဘူတင်ဒါသည် မက်မိုးရီထဲတွင် manifest အပြည့်အစုံကို စုစည်းပြီး publish callback ပြီးဆုံးအောင် စောင့်ပါသည်။ အရာဝတ္ထုနှစ်စုံလုံးသည် လမ်းကြောင်းကို key အဖြစ် သုံးပြီး `[Buffer, MIME type]` ကို value အဖြစ် သုံးပါသည်။ callback မသတ်မှတ်ထားပါက build သာ ပြဉာမည်။
- S3 သည် ဘာသာစကားအလိုက် HTML ကို ထုတ်လုပ်ပြီး compress လုပ်ပါသည်။ စာမျက်နှာများသည် fixed `/B.js` မှ style, import mapping နှင့် business script များကို load လုပ်ပါသည်။ multilingual link များကို sitemap တွင် မှတ်ပုံတင်ပါသည်။
- Publish လုပ်တဲ့အခါ object အမျိုးအစားအလိုက် `Content-Type` ကို သတ်မှတ်ပါ။ ပထမဆုံး hash resource များကို upload လုပ်ပါ။ ပထမဆုံး integrate လုပ်တဲ့အခါ `B.js` ကို အရင်ရေးပြီး၊ ပြီးမှ regular page နဲ့ homepage ကို ရေးပါ။ ထပ်မံ release လုပ်တဲ့အခါ homepage ကျော်ပြီးမှ `B.js` ကို switch လုပ်ပါ။ `/B.js` အတွက် `Cache-Control: no-store` ကို set လုပ်ပြီး၊ CDN နဲ့ Service Worker က cache ကို skip သွားအောင် ချိန်ညှိပါ။
- `webc site s3 --preview` သည် မက်မိုးရီမှ တိုက်ရိုက်ဖြင့် pages နှင့် static resources များကို ပေးအပ်ပြီး publish callback ကို skip လုပ်ပါသည်။ root path ကိုပယ်ပြီး၊ အဆုံးတွင် slash ရှိသော address များကို slash မပါသော address သို့ 301 ဖြင့် redirect လုပ်ပြီး query parameters များကို ထိန်းသိမ်းပါသည်။
- Resource name များသည် final content ၏ hash မှ ရရှိသည်။ Builder က ဦးစွာ reference လုပ်သော file များကို process လုပ်ပြီး၊ ထို့နောက် reference များကို ပြန်ရေး၍ upper-level file များ၏ hash ကို တွက်မည်။ Chunk များက cycle ဖြစ်လျှင် build ပြစ်မည်၊ reference chain ကို enumerate လုပ်မည်။

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` သို့မဟုတ် `-c` က site config file ကို ဆိုလိုသည်၊ default တွင် `site/site.nt` ကို ဖတ်မည်။
- `--preview` သည် build ပြီးနောက် preview server ကို start လုပ်မည်၊ listening address သည် `preview.host` နှင့် `preview.port` မှ ဆုံးဖြတ်မည်။

### `i18n`

တရားဝင်ဆောက်လုပ်မှုတွင် ရင်းမြစ်ဘာသာစကားဆိုင်ရာ ဖော်ပြချက်အတိုင်း ဒေသတွင်းနှင့် ပြင်ပကော်ပိုနင့်များကို ရွေးချယ်သည်။ ပရောဂျက်ရင်းမြစ်ဒိုင်ရက်တိုကို စစ်ဆေးရာတွင်လည်း မူဒစ်များကို ဖယ်ထုတ်သည်။ မူဒစ်ဒိုင်ရက်တိုကို ရှင်းလင်းစွာ သတ်မှတ်ပါက အမှားပြသမည်။ ဖွံ့ဖြိုးရေးအဘိဓာန်တွင် မူဒစ်များ ပါဝင်နိုင်သော်လည်း တင်ပို့၍မရ။ အမိန့်ထုတ်ပြန်မှုဘာသာစကားနှင့် ဖိုင်အမည်များအကြား တွဲဖက်မှုဖြစ်သည်။

- `--dir`：ရှာဖွေမည့်ဒိုင်ရက်တိုရီအစဉ်၊ ပုံမှန်တန်ဖိုး `['ui']`
- `--from`：ရင်းမြစ်ဘာသာစကား၊ ပုံမှန်အားဖြင့် ဆိုက်၏ `from` ကို အသုံးပြုမည်၊ ချိန်ညှိထားခြင်းမရှိပါက `zh` ကို အသုံးပြုမည်
- `--mode`：ကွန်ပိုင်းမုဒ်၊ `prod`၊ `comp` နှင့် `dev` ကို ထောက်ပံ့သည်၊ ပုံမှန် `prod` ဖြစ်သည်
- `--suffix`：ထုတ်လုပ်မှုပက်ကေ့ချ်ဖိုင်နာမည်၏နောက်ဆက်တွဲ၊ ချောင်းဖြစ်အောင်သတ်မှတ်ပါကဟက်ရှ်နာမည်သက်သက်ကိုထုတ်လွှတ်သည်၊ ပုံမှန်တန်ဖိုး `.js`
- `--out`: လောကယ် output directory၊ dev mode မှာ မူလအတိုင်း `.cache/i18n`၊ အခြား mode မှာ မူလအတိုင်း `dist/i18n`
- `--s3`：ထုတ်လုပ်မှုဘာသာစကားပက်ကေ့ချ်များကိုအော်ဘ်ဂျက်သိုလှောင်မှုသို့တင်ပြီး ပြန်လာသောလင့်ခ်များကို `lang_map` တွင်ရေးသည်၊ ပုံမှန်တန်ဖိုး `false`
- `--tran`：ဖန်တီးမှုမစတင်မီ `tran` ဖြင့်စကားလုံးအပိုင်းများကိုဘာသာပြန်သည်၊ ပုံမှန်တန်ဖိုး `false`
- `--include-demo`：`demo` ဒိုင်ရက်တိုရီအတွင်းရှိစကားလုံးအပိုင်းများကိုပါဝင်ပါမလား၊ ပုံမှန်တန်ဖိုး `false`

### `tran`

ပထမဦးစွာ [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) ဖြင့်တစ်လွှာ `.nt` ဝါကျစနစ်နှင့်အင်တာပိုလေးရှင်းပြောင်းလဲကိန်းများကိုစစ်ဆေးပြီးနောက် [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) ကိုခေါ်ဆို၍စကားလုံးအပိုင်းများနှင့်စာတမ်းများကိုဘာသာပြန်သည်။

- `--dir`：ဘာသာပြန်မည့်ဒိုင်ရက်တိုရီအစဉ်၊ ချောင်းဖြစ်ပြီး `i18n.nt` ရှိပါကကိန်းရွယ်ဖိုင်၏စည်းမျဉ်းများအတိုင်းလုပ်ဆောင်သည်
- `-c, --conf`：တာဝန်ကိန်းရွယ်ဖိုင်လမ်းကြောင်းကိုသတ်မှတ်သည်
- `--from`：ရင်းမြစ်ဘာသာစကားကုဒ်၊ ပုံမှန်အားဖြင့် `zh`
- `-t, --to`：ပစ်မှတ်ဘာသာစကားကုဒ်အစဉ်ကိုသတ်မှတ်သည်၊ ကော်မာဖြင့်ခွဲခြားခြင်းသို့မဟုတ်ပါရာမီတာကိုထပ်ခါထပ်ခါပေးခြင်းကိုထောက်ပံ့သည်
- `--api-conf`：မော်ဒယ်အင်တာဖေ့စ်ကိန်းရွယ်ဖိုင်လမ်းကြောင်း (ပုံမှန်အားဖြင့် `I18N_API_CONF` သို့မဟုတ်စနစ်ကိန်းရွယ်ဒိုင်ရက်တိုရီ `i18n.site/api.nt` မှဖတ်သည်)
- `-j, --jobs`：စုစုပေါင်းဘာသာပြန်မှုတစ်ပြိုင်နက်လုပ်ဆောင်နိုင်သောအများဆုံးအရေအတွက်
- `--theirs`：Git ပဋိပက္ခအမှတ်အသားများရှိပါကပေါင်းစည်းမှုဘက်ကိုဦးစားပေးသည်၊ ပုံမှန်တန်ဖိုး `false`
- `--purge`：ပစ်မှတ်ဒိုင်ရက်တိုရီရှိဘာသာပြန်ထားသောကက်ရှ်များကိုဖယ်ရှားပြီးထွက်သည်၊ ဘာသာပြန်အင်တာဖေ့စ်ကိုမတောင်းဆိုပါ၊ ပုံမှန်တန်ဖိုး `false`
- `--check`：ဘာသာပြန်မှုမစတင်မီ `.nt` ဖွဲ့စည်းပုံကိုစစ်ဆေးသည်၊ `--no-check` ဖြင့်လျစ်လျူရှုနိုင်သည်၊ ပုံမှန်တန်ဖိုး `true`
- `--plain`：ဘာသာပြန်မှုအဆင့်ကိုမျဉ်းအလိုက်မဖြစ်မနေထုတ်ပြသည်၊ ပုံမှန်အားဖြင့်တာမီနယ်တွင်အဆင့်တန်းကိုအလိုအလျောက်ပြန်လည်ဖော်ပြသည်၊ ပုံမှန်တန်ဖိုး `false`
- `--quiet`：ဘာသာပြန်မှုအဆင့်ကိုအချိန်နှင့်တစ်ပြေးညီထုတ်ပြခြင်းကိုပိတ်သည်၊ ပုံမှန်တန်ဖိုး `false`
- `--retry`：အချို့ဖိုင်များ အောင်မြင်မှုမရှိသည့်အခါ အလိုအလျောက် ပြန်ကြားပေးမည့် ပြန်လည်ကြိုးစားမှုအကြိမ်ရေ၊ ပုံမှန်အားဖြင့် `3`

## ကိန်းရွယ်ဖိုင်

### ဘာသာပြန်တာဝန်ကိန်းရွယ် `i18n.nt`

`webc tran` ကိုလုပ်ဆောင်ပြီး `--dir` ကိုမသတ်မှတ်ထားပါက လုပ်ငန်းဒိုင်ရက်တိုရီတွင် `i18n.nt` ကိုရှာဖွေသည်။

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`：ရှာဖွေမည့် `i18n` ဒိုင်ရက်တိုရီလမ်းကြောင်းသို့မဟုတ်ဝင်္ကပ်ပုံစံ
- `from`：ရင်းမြစ်ဘာသာစကားကုဒ်
- `to`：ပစ်မှတ်ဘာသာစကားကုဒ်စာရင်း၊ မဖော်ပြပါကထောက်ပံ့ထားသောဘာသာစကားအားလုံးသို့ဘာသာပြန်သည်

မော်ဒယ်အင်တာဖေ့စ်ကိန်းရွယ် `api.nt`၊ စကားလုံးစာရင်း `i18n.term.nt` နှင့်ဘာသာပြန်ကက်ရှ်စနစ်တို့ကို [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) ဖြင့်စုစည်းစီမံသည်။

### အော်ဘ်ဂျက်သိုလှောင်မှုတင်ခြင်းအတွက်ပတ်ဝန်းကျင်ပြောင်းလဲကိန်းများ

`webc i18n --s3` ကို လည်ပတ်သောအခါ၊ [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) မှတစ်ဆင့် အကြောင်းအရာ၏ ဟက်ရှ်အတိုင်းအတာအရ ဘာသာစကားပက်ကေ့ချ်များကို အပ်ဒေါင်းလုဒ်လုပ်ပြီး၊ `--suffix` ကို အသုံးပြု၍ အဆုံးသတ်အမှတ်ပါသော အိုဘ်ဂျက်များ သို့မဟုတ် အဆုံးသတ်အမှတ်မပါသော အိုဘ်ဂျက်များထဲသို့ ရေးသွင်းမည်ကို ဆုံးဖြတ်နိုင်သည်။
