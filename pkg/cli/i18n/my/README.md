# @webc.site/cli

`webc` command-line tool၊ ကွန်ပုန့် scaffold ဖွဲ့ခြင်း၊ hot-update debug၊ အဆင့်နှစ်သင့် independent Web component build၊ Git နှင့် relative-path symlink အခြေခံ ကွန်ပုန့် sync၊ multilingual translation compile နှင့် static showcase site build တို့ကို ဆောင်ရွက်သည်။

အခွဲ command တစ်ခုစီကို module အဖြစ် path ဖြင့် export ထားပြီး Node သို့မဟုတ် Bun script တွင် programmatic မှ ခေါ်ဆိုနိုင်သည်။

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
# အဆင့်၁: `ui/` ကို readable၊ relative path၊ npm မလိုအပ်သော download လုပ်နိုင်သော component အဖြစ် compile ပါ (`dist/dl`)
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

# standalone display site build လုပ်သည် (/c/ online ကွန်ပေါင်းနင့် package နှင့် component-wise lazy-load demo language pack တို့ကို sync export)၊ local preview စတင်နိုင်သည်
webc site --preview
```

## ကွန်မန်းလိုင်း ပါရာမီတာများ

### `new <name>`

စတင်စာလုံးက scaffold အမျိုးအစားကို ဆုံးဖြတ်သည်။ ရှိပြီးသား folder ကို overwrite မည်မဟုတ်ပါ။

- `webc new motionCurve` သည် camelCase naming ကို အသုံးပြုပြီး pure script entry `_.js` နှင့် release မရသေးသော `i18n/<from>/README.md` ကို ဖန်တီးပေးသည်။
- `webc new Alert` သည် PascalCase naming ကို အသုံးပြုပြီး component entry၊ style၊ documentation၊ component glossary entry နှင့် standalone demo ကို ဖန်တီးပေးသည်။

- `<name>`: မဖြစ်မနေ positional argument၊ component အမည်
- `--ui-dir`：ကွန်ပိုနင့်လိုင်ဘရာရီ၏ အမြစ်ဒိုင်ရက်တိုရီ၊ ပုံမှန်အားဖြင့် `ui`
- `--from`：ရင်းမြစ်ဘာသာစကားကုဒ်၊ ပုံမှန်အားဖြင့် `zh`
- `--cat` : `site/compGroup.js` ထဲ ရိုက်ထည့်မည့် အမျိုးအစားအမည် (camelCase ဆိုလျှင် default တွင် `cat_js` သို့ ချိတ်ဆက်သည်)

### `check`

သဏ္ဍာရီယူနစ်စစ်ဆေးမှု၊ repository static spec guard၊ `ext/webc` symlink မှန်ကန်မှုစစ်ဆေးခြင်း (ရှိလျှင် parent directory `../webc/ui` ဖင့် validate လုပ်သည်) နှင့် `knip` တို့ကို တစ်ပြိုင်နက် execute လုပ်သည်။ Exception ဖြစ်ပါက non-zero exit status ဖင့် အဆုံးသတ်သည်။

### `dev [comp]`

single ကွန်ပေါင်းနင့် isolated debug သို့မဟုတ် display site dev server ကို စတင်သည်။

- `[comp]`: optional component အမည်၊ မဖော်ပြပါက full site showcase service ကို စတင်မည်
- `--ui-dir`：ကွန်ပိုနင့်လိုင်ဘရာရီ၏ အမြစ်ဒိုင်ရက်တိုရီ၊ ပုံမှန်အားဖြင့် `ui` ဖြစ်သည်
- `--site-dir`：စာမျက်နှာ၏ဆော့စ်ကုဒ်ဒိုင်ရက်တိုရီ၊ ပုံမှန်တန်ဖိုး `site`
- `--conf, -c`：site config file path၊ default တွင် `<site-dir>/site.nt` ကို ဖတ်သည်
- `--from`：ရင်းမြစ်ဘာသာစကားကုဒ်၊ ပုံမှန်အားဖြင့် `zh`
- `--port`- Web ဒီဘဂျ်ပေါ်တ်၊ ဖိသိပ်အခြေ `3000`
- `--host`：နားထောင်မည့် ဟိုက်စ်အက်ဒရက်စ်၊ ပုံမှန်အားဖြင့် `127.0.0.1`

### `dl`

အဆင့်၁ build: component directory ကို readable၊ npm မလိုအပ်သော standalone ESM directory အဖြစ် compile ပါ (`<Comp>/_.js`၊ `<Comp>/_.css`၊ `<Comp>/i18n/<lang>.js`၊ shared runtime `_/` နှင့် `manifest.json`)။

- `--ui-dir`：ကွန်ပိုနင့်လိုင်ဘရေရီ၏ အမြစ်ဒိုင်ရက်တိုရီ၊ ပုံမှန်အားဖြင့် `ui`
- `--from`：ရင်းမြစ်ဘာသာစကားကုဒ်၊ ပုံမှန်အားဖြင့် `zh`
- `--out`：အထွက်ဒိုင်ရက်တိုရီ၊ ပုံမှန်အားဖြင့် `dist/dl`
- `--tran`: build မဖြစ်မီ `tran` incremental translation ကို အရင် run ပါ၊ default `false`

### `pub`

အဆင့်၂ build: `dl` output directory ကိုသာ ဖတ်ပြီး root directory တွင် minified `<Comp>.js` (inline CSS၊ dedup split `svg/<hash>.js`၊ single-component directory `i18n/<Comp>/<lang>.js`) နှင့် `dl/` subdirectory ပါဝင်သော two-layer publish package ကို ဖန်တီးသည်။

- `--dl`: အဆင့်၁ build output directory၊ default `dist/dl`
- --out: ပရိုဂရမ်ထုတ်ဝေမှုအတွက် အထွက်ဒိုင်ရက်တိုရီ၊ ပုံမှန်တန်ဖိုးမှာ dist/pub ဖြစ်သည်
- `--name`: ဖန်တီးမည့် `package.json` package အမည်၊ default `@webc.site/ui`
- `--ver`: package version ကို သတ်မှတ်ပါ၊ မဖော်ပြပါက လက်ရှိလုပ်ငန်းဒိုင်ရက်တိုင်း၏ `package.json` ကို ဖတ်ရှုပြီး `0.1.0` သို့ ပြန်လည်သတ်မှတ်မည်

### `add [comp..]`

Host project ၏ မိခင် directory တွင် `webc` repo ကို auto clone သို့မဟုတ် fast-forward pull လုပ်သည် (default: `../webc`)။ Project source code နှင့် `site.nt` တွင် enable လုပ်ထားသော built-in views များကို scan ပြီးနောက်၊ လိုအပ်သော ကွန်ပုန့်များနှင့် ၎င်း transitive dependencies များကို relative-path symlink ဖြင့် `ext/webc` သို့ ချိတ်ဆက်သည်။ Workspace တွင် uncommitted changes ရှိနေပါက သို့မဟုတ် offline ဖြစ်နေပါက local copy ကို ထားရှိပြီး symlink sync ကို ဆက်လုပ်သည်။

- `[comp..]` - optional positional argument။ ပေးမထားပါက project references များကို auto scan လုပ်ပြီး၊ ပေးထားပါက သတ်မှတ်ထားသော ကွန်ပုန့်နှင့် ၎င်း transitive dependencies အတိုင်း symlink ချိတ်ဆက်သည်
- `--ext, --out` - external component သုံးမည့် target directory၊ default `ext/webc`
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
- `page` ကို ဆိုင်းရင်းမြစ်ဒိုက်ထရီထဲ `page/` တစ်ခုလုံး ချပ်ပေးသည်။ ဆာဗာ `/zh/doc/dev` ကို `/zh/doc/dev.html` ဟောင်းဖြတ်ရမည်။ ဆိုင်းအတွင်း ချိတ်ဆက်မှုများ JSON ကို လိုအပ်သလို ဖော်တင်သည်။ 404၊ RSS၊ ဆိုင်းမပ်၊ အိုင်ကွန်နှင့် `/c/` ကွန်ပွနန့်ပက်ကေ့ဂျ်တို့ကို ထိန်းသိမ်းထားပါ။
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
- `page` တွင် `cdn_out` ကို set လုပ်၍ resource output directory သီးခြားကို specify လုပ်နိုင်သည်။ Output directory သည် working directory ကို ချုံ့၍ resolve လုပ်ပြီး၊ build ဖြစ်သည့်အခါ clean လုပ်သည်။ Dedicated directory ကို အသုံးပြုပါ။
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

ဒိုင်ရက်တိုရီအတွင်းရှိကော်ပိုနင့်အားလုံး၏စကားလုံးအပိုင်းများကိုရှာဖွေပြီး ဖွံ့ဖြိုးတိုးတက်မှုအခြေအနေတွင်ကော်ပိုနင့်မော်ဂျူးအလိုက် သို့မဟုတ်ထုတ်လုပ်မှုအခြေအနေတွင်အကြောင်းအရာဟက်ရှ်အလိုက်ဘာသာစကားပက်ကေ့ချ်များကိုဖန်တီးသည်။

- `--dir`：ရှာဖွေမည့်ဒိုင်ရက်တိုရီအစဉ်၊ ပုံမှန်တန်ဖိုး `['ui']`
- `--from`：ပြန်လည်သုံးစွဲမည့်ရင်းမြစ်ဘာသာစကားကုဒ်၊ ပုံမှန်တန်ဖိုး `zh`
- `--mode`：ဖန်တီးမှုပုံစံ၊ `prod` နှင့် `dev` ကိုထောက်ပံ့သည်၊ ပုံမှန်တန်ဖိုး `prod`
- `--suffix`：ထုတ်လုပ်မှုပက်ကေ့ချ်ဖိုင်နာမည်၏နောက်ဆက်တွဲ၊ ချောင်းဖြစ်အောင်သတ်မှတ်ပါကဟက်ရှ်နာမည်သက်သက်ကိုထုတ်လွှတ်သည်၊ ပုံမှန်တန်ဖိုး `.js`
- `--out`：ဒေသခံထုတ်လွှတ်မည့်ဒိုင်ရက်တိုရီ၊ ပုံမှန်တန်ဖိုး `dist/i18n`
- `--s3`：ထုတ်လုပ်မှုဘာသာစကားပက်ကေ့ချ်များကိုအော်ဘ်ဂျက်သိုလှောင်မှုသို့တင်ပြီး ပြန်လာသောလင့်ခ်များကို `lang_map` တွင်ရေးသည်၊ ပုံမှန်တန်ဖိုး `false`
- `--tran`：ဖန်တီးမှုမစတင်မီ `tran` ဖြင့်စကားလုံးအပိုင်းများကိုဘာသာပြန်သည်၊ ပုံမှန်တန်ဖိုး `false`
- `--include-demo`：`demo` ဒိုင်ရက်တိုရီအတွင်းရှိစကားလုံးအပိုင်းများကိုပါဝင်ပါမလား၊ ပုံမှန်တန်ဖိုး `false`

### `tran`

ပထမဦးစွာ [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) ဖြင့်တစ်လွှာ `.nt` ဝါကျစနစ်နှင့်အင်တာပိုလေးရှင်းပြောင်းလဲကိန်းများကိုစစ်ဆေးပြီးနောက် [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) ကိုခေါ်ဆို၍စကားလုံးအပိုင်းများနှင့်စာတမ်းများကိုဘာသာပြန်သည်။

- `--dir`：ဘာသာပြန်မည့်ဒိုင်ရက်တိုရီအစဉ်၊ ချောင်းဖြစ်ပြီး `i18n.nt` ရှိပါကကိန်းရွယ်ဖိုင်၏စည်းမျဉ်းများအတိုင်းလုပ်ဆောင်သည်
- `-c, --conf`：တာဝန်ကိန်းရွယ်ဖိုင်လမ်းကြောင်းကိုသတ်မှတ်သည်
- `--from`：ရင်းမြစ်ဘာသာစကားကုဒ်၊ ပုံမှန်တန်ဖိုး `zh`
- `-t, --to`：ပစ်မှတ်ဘာသာစကားကုဒ်အစဉ်ကိုသတ်မှတ်သည်၊ ကော်မာဖြင့်ခွဲခြားခြင်းသို့မဟုတ်ပါရာမီတာကိုထပ်ခါထပ်ခါပေးခြင်းကိုထောက်ပံ့သည်
- `--api-conf`：မော်ဒယ်အင်တာဖေ့စ်ကိန်းရွယ်ဖိုင်လမ်းကြောင်း (ပုံမှန်အားဖြင့် `I18N_API_CONF` သို့မဟုတ်စနစ်ကိန်းရွယ်ဒိုင်ရက်တိုရီ `i18n.site/api.nt` မှဖတ်သည်)
- `-j, --jobs`：စုစုပေါင်းဘာသာပြန်မှုတစ်ပြိုင်နက်လုပ်ဆောင်နိုင်သောအများဆုံးအရေအတွက်
- `--theirs`：Git ပဋိပက္ခအမှတ်အသားများရှိပါကပေါင်းစည်းမှုဘက်ကိုဦးစားပေးသည်၊ ပုံမှန်တန်ဖိုး `false`
- `--purge`：ပစ်မှတ်ဒိုင်ရက်တိုရီရှိဘာသာပြန်ထားသောကက်ရှ်များကိုဖယ်ရှားပြီးထွက်သည်၊ ဘာသာပြန်အင်တာဖေ့စ်ကိုမတောင်းဆိုပါ၊ ပုံမှန်တန်ဖိုး `false`
- `--check`：ဘာသာပြန်မှုမစတင်မီ `.nt` ဖွဲ့စည်းပုံကိုစစ်ဆေးသည်၊ `--no-check` ဖြင့်လျစ်လျူရှုနိုင်သည်၊ ပုံမှန်တန်ဖိုး `true`
- `--plain`：ဘာသာပြန်မှုအဆင့်ကိုမျဉ်းအလိုက်မဖြစ်မနေထုတ်ပြသည်၊ ပုံမှန်အားဖြင့်တာမီနယ်တွင်အဆင့်တန်းကိုအလိုအလျောက်ပြန်လည်ဖော်ပြသည်၊ ပုံမှန်တန်ဖိုး `false`
- `--quiet`：ဘာသာပြန်မှုအဆင့်ကိုအချိန်နှင့်တစ်ပြေးညီထုတ်ပြခြင်းကိုပိတ်သည်၊ ပုံမှန်တန်ဖိုး `false`
- `--retry`：အချို့ဖိုင်များ အောင်မြင်မှုမရှိသည့်အခါ အလိုအလျောက် ပြန်ကြားပေးမည့် ပြန်လည်ကြိုးစားမှုအကြိမ်ရေ၊ ပုံမှန်အားဖြင့် `3`

## Programming API

Sub-command module များသည် `@webc.site/cli/cmd/` တွင် ရှိသည်၊ default export function သည် options object သို့မဟုတ် positional parameter များကို receive လုပ်မည်၊ parameter name များသည် CLI option များ၏ snake_case ပုံစံ ဖြစ်သည်။

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')`၊ component directory ကို generate လုပ်ပြီး absolute path ကို return လုပ်မည်။
- `cmd/dev.js` ဖြစ်၍ `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, cache_dir, port, host })` ဖြစ်ပြီး၊ default အား `comp` ဖုလ်၊ `port` သည် `3000`၊ `host` သည် `127.0.0.1` ဖြစ်သည်။ `{ web, url }` ကို ပြန်ပြေပေးပြီး၊ site-wide mode တွင် normalized `conf` ကိုလည်း ပါဝင်သည်။
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`၊ default output `dist/dl`၊ `{ out_dir, comp_li, manifest }` ကို return လုပ်မည်။
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`၊ default: `dist/dl` ကို ဖတ်မည်၊ output `dist/pub`၊ package name `@webc.site/ui`၊ `{ out_dir, name, version, comp_li }` ကို return လုပ်မည်။
- `cmd/add.js` — `add(name_li = [], { cwd, ext, from, repo, site_dir, pull, spawnFn })` သည် parent directory `webc` repo ကို clone သို့မဟုတ် pull လုပ်ပြီး၊ relative path ဖြင့် components နှင့် transitive dependencies ကို symlink တွဲပေးကာ `{ created, skipped, repo, action }` ကို return လုပ်သည်။ ထို့အပြင် `addCheck(cwd, ext_dir, from)`၊ `addPrune(cwd, ext_dir, from, site_dir)` နှင့် status constants `ST_OK`၊ `ST_WRONG`၊ `ST_REAL`၊ `ST_BROKEN` များကိုလည်း export လုပ်သည်။
- `cmd/i18n.js`：`i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`၊ မူလရှာဖွေသည့်နေရာမှာ `['ui']`၊ ပုံစံမှာ `prod`၊ ထုတ်လွှတ်ရာမှာ `dist/i18n` ဖြစ်ပြီး ပြန်လည်ရရှိသည့်တန်ဖိုးမှာ `{ manifest, lang_map, asset_li, diag_li }` ဖြစ်သည်။
- `cmd/tran.js`：`tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`။ `clear` သည် မှန်လျှင် `{ cleared }` ကို ပြန်လည်ပေးပို့ပြီး မှန်ခြင်းမဟုတ်လျှင် SDK ဘာသာပြန်ရလဒ်ကို ပြန်လည်ပေးပို့သည်။ `on_progress(ev)` သည် တိုးတက်မှုအဖြစ်အပျက်များကို လက်ခံပြီး အဖြစ်အပျက်ဖီးလ်များမှာ `kind`၊ `done`၊ `total`၊ `hit`၊ `fail`၊ `out` နှင့် `msg` တို့ဖြစ်သည်။ မော်ဂျူးသည် `progressRender(plain, out)` ကိုလည်း ထုတ်လွှတ်ပြီး တိုးတက်မှုပြသမှု ပြန်လည်ခေါ်ဆိုမှုကို ပြန်လည်ပေးပို့သည်။
- `cmd/site.js`：`site(cwd)` သည် ဘာသာပြန်ပြန်လည်ခေါ်ဆိုမှုနှင့် ကွန်ပုန့် ထုတ်ဝေရေးပြန်လည်ခေါ်ဆိုမှုများကို ချိန်ညှိထားသော ဆိုက်တည်ဆောက်ရေးလုပ်ငန်းကို ပြန်လည်ပေးပို့ပြီး ဆက်လက်ချိတ်ဆက်သတ်မှတ်ကာ `build()` ကို ခေါ်ဆိုနိုင်သည်။

Option defaults များကို `@webc.site/cli/const.js` တွင် စုစည်းထားပြီး၊ `DEFAULT_UI_DIR`၊ `DEFAULT_SITE_DIR`၊ `DEFAULT_EXT_DIR`၊ `DEFAULT_FROM`၊ `DEFAULT_OUT`၊ `DEFAULT_DL_OUT`၊ `DEFAULT_PUB_OUT`၊ `DEFAULT_PKG`၊ `DEFAULT_WEBC_REPO`၊ `DEFAULT_SUFFIX` နှင့် `DEFAULT_RETRY` ပါဝင်သည်။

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
