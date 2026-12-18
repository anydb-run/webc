# @webc.site/cli

`webc` command-line tool, responsible for ကွန်ပေါင်းနင့် scaffold ဖန်တီးခြင်း၊ hot-update debug၊ two-step standalone Web ကွန်ပေါင်းနင့် build၊ npm ကင်းသော ကွန်ပေါင်းနင့် download/install၊ multi-language translation compile နှင့် static display site build တို့ကို တာဝန်ယူလုပ်ဆောင်သည်။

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

`webc add api` ကို လည်ပတ်၍ site request၊ CAPTCHA၊ login popup ၏ default config ကို install လုပ်ပါ။ Init တက်ဝင်သော module တစ်ခုစီက မိမိ `default.js` ကို ထားရှိပြီး၊ local ပြင်ဆင်ချက်များကို ပြန်တပ်လည်း ကြာရှင်မည်။ `--force` သုံးလျှင် local ပြင်ဆင်ချက်များကို အဖုံးထပ်မည်။ အသေးစိတ် [ယမန်တော်စတင်ခြင်း](https://webc.site/zh/ui/api) ကို ရှုပါ။

Component များကို သီးသန့် build လုပ်ပြီး target directory သို့ download လုပ်ပါ။

```sh
# အဆင့်၁: `ui/` ကို readable၊ relative path၊ npm မလိုအပ်သော download လုပ်နိုင်သော component အဖြစ် compile ပါ (`dist/dl`)
webc dl

# အဆင့်၂: `dist/dl` မှ CDN/npm publish အတွက် minified နှင့် online URL import နိုင်သော build output ဖန်တီးပါ (`dist/pub`)
webc pub

# default npm CDN မှ `Copy` နှင့် ၎င်း dependency component များကို `src/ui` သို့ download ပါ (`package.json` မပြောင်းလဲပါ)
webc add Copy

# လိုအပ်သလို သတ်မှတ်ဘာသာစကားကိုသာ download လုပ်ပြီး source သို့မဟုတ် output directory ကို ကိုယ်တိုင် set နိုင်သည်
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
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

သတ်မှတ်ထားသော ကွန်ပေါင်းနင့် directory တွင် pure functional ကွန်ပေါင်းနင့် scaffold ဖန်တီးသည်၊ တပြိုင်နက်ဖြင့် `i18n/<from>/README.md`၊ `i18n/<from>/_.nt`၊ `demo/_.js`၊ `demo/_.styl` နှင့် `demo/i18n/<from>/_.nt` တို့ကို ဖန်တီးပေးသည်။

- `<name>`: မဖြစ်မနေ positional argument၊ component အမည်
- `--ui-dir`：ကွန်ပိုနင့်လိုင်ဘရာရီ၏ အမြစ်ဒိုင်ရက်တိုရီ၊ ပုံမှန်အားဖြင့် `ui`
- `--from`：ရင်းမြစ်ဘာသာစကားကုဒ်၊ ပုံမှန်အားဖြင့် `zh`

### `dev [comp]`

single ကွန်ပေါင်းနင့် isolated debug သို့မဟုတ် display site dev server ကို စတင်သည်။

- `[comp]`: optional component အမည်၊ မဖော်ပြပါက full site showcase service ကို စတင်မည်
- `--ui-dir`：ကွန်ပိုနင့်လိုင်ဘရာရီ၏ အမြစ်ဒိုင်ရက်တိုရီ၊ ပုံမှန်အားဖြင့် `ui` ဖြစ်သည်
- `--site-dir`：စာမျက်နှာ၏ဆော့စ်ကုဒ်ဒိုင်ရက်တိုရီ၊ ပုံမှန်တန်ဖိုး `site`
- `--conf, -c`：site config file path၊ default တွင် `<site-dir>/site.nt` ကို ဖတ်သည်
- `--from`：ရင်းမြစ်ဘာသာစကားကုဒ်၊ ပုံမှန်အားဖြင့် `zh`
- `--ext`：site route extension ကို override လုပ်သည်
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

### `add <comp..>`

အဆင့်၁ `dl` output မှ npm မလိုအပ်သော component များနှင့် transitive dependency များကို target directory သို့ download လုပ်သည်၊ host ၏ `package.json` ကို မပြောင်းလဲဘဲ output directory တွင် `cache.csv` ကို ထိန်းသိမ်းကာ local manual edit များကို ကာကွယ်သည် (local modification တွေ့ပါက default ဖြင့် skip လုပ်ပြီး overwrite မည်မဟုတ်)။

- `<comp..>`: မဖြစ်မနေ positional argument၊ component အမည် (`Copy`)၊ package qualified name (`@scope/pkg@ver/Comp`) သို့မဟုတ် online URL တို့ကို accept လုပ်သည်
- `--from, --src`：ကွန်ပေါင်းနင့် source၊ npm package name၊ local directory သို့မဟုတ် remote HTTP address တို့ကို support လုပ်သည်၊ default `@webc.site/ui`
- `-o, --out`：ရှာဖွေထားသော ဒေတာများကို ရေးသွင်းမည့် ဒိုင်ရက်တိုရီဖြစ်ပြီး၊ ပုံမှန်အားဖြင့် `src/ui` ဖြစ်သည်
- `--lang`: download လုပ်မည့် language code စာရင်းကို သတ်မှတ်ပါ (fallback source language ကို အမြဲ ထိန်းသိမ်းသည်；မဖော်ပြပါက available language အားလုံးကို download လုပ်မည်)
- `--force`: local manual edit များ ရှိနေပါက force overwrite လုပ်ပါ၊ default `false`

Multi-language component များသည် relative import ဖြင့် `$i18n/_.js` ပေါ်တွင် မူတည်ပါသည်။ `webc dl` က component entry၊ entry မှ reference လုပ်သော helper JS module များနှင့် `default.js` ထဲက `$i18n` macro များကို compile လုပ်မည်။ `webc add` က ဤ module ကို auto install လုပ်မည်၊ single install လုပ်လျှင် `webc add '$i18n'` သုံးပါ၊ CDN ပေါ် publish လုပ်ပြီးနောက် `$i18n.js` နှင့် တူညီမည်။

### `site [mode]`

`webc site app`၊ `webc site page` သို့မဟုတ် `webc site s3` ကိုသုံး၍ build mode ရွေးချယ်ပါ။ ထည့်မလျှင် `page` ကို build လုပ်မည်။ Repo ထဲတွင် `bun site` ကို `webc site` နှင့် ချိုးဖြင့် သုံးနိုင်သည်။

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev/index.html
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
  s3/
    www/
      index.html
      zh/doc/dev/index.html
      favicon.svg
      robots.txt
      sitemap.xml
    assets/<hash>
    mime.json
```

- `app` သည် mobile WebView အတွက် ကိုက်ညီသည်။ Entry က `#/zh/doc/dev` ပုံစံ route သုံးသည်။ Page data၊ demo၊ glossary နှင့် code dependency များကို JS တစ်ခုတည်းထဲ package လုပ်ထားသည်။ Style များကို package ထဲတွင် embed လုပ်ပြီး system font သုံးသည်။ Business API များကို app က ကိုယ်တိုင် supply လုပ်မည်။
- `page` က `page/` အားလုံးကို site root သို့ deploy လုပ်သည်။ Route တစ်ခုချင်းစီတွင် default ဟု `index.html` ကို generate လုပ်မည်၊ `/zh/doc/dev` သို့ access လျှင် pre-rendered document ကို ဖတ်မည်။ Site အတွင်း navigation မှာ JSON ကို on-demand load လုပ်မည်။ 404၊ RSS၊ sitemap၊ icon များနှင့် `/c/` component package များကို ထိန်းသိမ်းမည်။
- `s3` က ဦးစွာ `assets/` အောက်ရှိ object များကို `mime.json` တွင် ဖော်ပြထားသော Content-Type ဖြင့် independent resource domain သို့ upload လုပ်ပြီး၊ ထို့နောက် `www/` ကို publish လုပ်မည်။ Resource domain က main site ကို cross-origin read လုပ်ခွင့် ချထားရမည်၊ main site Cookie scope တွင် resource domain ကို exclude လုပ်ထားရမည်။ HTML နှင့် SEO file များကို main site တွင် ထားရှိမည်။

Publish setting များကို `site/site.nt` တွင် ရေးသားပြီး၊ mode ပြောင်းလုပ်လျှင် mode name မျှ ထုတ်ရမည်။

```nt
out: dist/site
ui_dir: ui
from: zh
publish: publish.js

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` သည် mode သုံးမျိုးအားလုံး အတွက် shared output root ဖြစ်သည်။ `ui_dir` က component library directory ကို ဆိုလိုသည်၊ `from` က source language ကို ဆိုလိုသည်။
- `page.prefix` က resource path ကို ဆိုလိုသည်၊ default သည် `/a/` ဖြစ်သည်။ `/static/` သို့ ပြောင်းလျှင် resource များကို `page/static/` တွင်လည်း ရေးမည်။
- `s3.prefix` တွင် independent resource domain နှင့် path ကို ဖြည့်ပါ။ Publish ဖြစ်တိုင်း example domain ကို ပြောင်းလဲပါ။ `s3.extensionless` ကို `false` ဖြစ်အောင် set လျှင် file extension များကို မူရင်းအတိုင်း ထိန်းသိမ်းမည်။
- Web mode နှစ်မျိုးလုံးတွင် `ext: .html` set လျှင် page extension ကို ထိန်းသိမ်းမည်၊ `cdn_out` set လျှင် resource output directory တစ်ခုကို သီးသန့် ဆိုလိုမည်။ Output directory များကို working directory မှ relative ဖြင့် resolve လုပ်မည်၊ build အثناءတွင် clean လုပ်မည်ဖြစ်သောကြောင့် dedicated directory ကို သုံးပါ။
- Top level တွင် `tran: true` set လျှင် build ဖြစ်မီ incremental translation ကို လည်ပတ်မည်၊ default တွင် off ဖြစ်သည်။

`publish` သည် `site.nt` နှင့် တူညီသော directory တွင်ရှိသော JS config file ကို ညွှန်ပြသည်၊ build အثناءတွင် load လုပ်မည်။ အောက်ဖော်ပြသော example တွင် Page က dependency များကို package လုပ်မည်၊ S3 က jsDelivr မှ specific version `icode` ကို load လုပ်မည်။ Page ကလည်း တူညီသော mapping ကို သုံးလျှင် export object တွင် `page: { importmap }` ကို ရှာ့ပါ။

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- `importmap` ၏ key များက module များကို exact match လုပ်နိုင်သည်၊ `/` နှင့် ပြီးသော package prefix များကို sub-path match လုပ်ရန် သုံးနိုင်သည်။ Prefix mapping value များလည်း `/` ဖြင့် ပြီးရမည်။ Mapping ကို ထပ်မလျှင် local dependency ကို package လုပ်မည်။ App က dependency များကို အမြဲ package လုပ်သည်။
- Default တွင် disk-only ဖြစ်သည်။ Build အثناءတွင် upload လုပ်ရန် JS config ၏ `s3` တွင် `async upload(key, buf, mime)` ကို ရှာ့ပါ။ `buf` ကို `prefix + key` နှင့် သက်ဆိုင်သော object တွင် မူရင်းအတိုင်း ရေးပါ၊ Content-Type ကို `mime` ဖြစ်အောင် set လုပ်ပါ။ Builder က upload ပြီးဆုံးသည့်အထိ မျှော်လင့်မည်၊ upload ပြစ်လျှင် exception ကို throw လုပ်ရမည်။ Return value များက naming တွင် ပါဝင်မည် မဟုတ်ပါ။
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
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })`၊ default: `comp` ကွာ၊ `port` = `3000`၊ `host` = `127.0.0.1`။ `{ web, url }` ကို return လုပ်မည်၊ site-wide mode တွင် normalized `conf` ကိုလည်း ပါဝင်မည်။
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`၊ default output `dist/dl`၊ `{ out_dir, comp_li, manifest }` ကို return လုပ်မည်။
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`၊ default: `dist/dl` ကို ဖတ်မည်၊ output `dist/pub`၊ package name `@webc.site/ui`၊ `{ out_dir, name, version, comp_li }` ကို return လုပ်မည်။
- `cmd/add.js`：`add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })`၊ မူလအရင်းအမြစ်မှာ `@webc.site/ui` ဖြစ်ပြီး ထုတ်လွှတ်ရာမှာ `src/ui` ဖြစ်သည်။ `fetchFn` ဖြင့် ကွန်ရက်တောင်းဆိုမှုကို အစားထိုးနိုင်သည်၊ `cdn_li` ဖြင့် CDN ဟိုက်စတ် အလားအလာကို သတ်မှတ်သည်။ ပြန်လည်ရရှိသည့်တန်ဖိုးမှာ `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }` ဖြစ်သည်။
- `cmd/i18n.js`：`i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`၊ မူလရှာဖွေသည့်နေရာမှာ `['ui']`၊ ပုံစံမှာ `prod`၊ ထုတ်လွှတ်ရာမှာ `dist/i18n` ဖြစ်ပြီး ပြန်လည်ရရှိသည့်တန်ဖိုးမှာ `{ manifest, lang_map, asset_li, diag_li }` ဖြစ်သည်။
- `cmd/tran.js`：`tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`။ `clear` သည် မှန်လျှင် `{ cleared }` ကို ပြန်လည်ပေးပို့ပြီး မှန်ခြင်းမဟုတ်လျှင် SDK ဘာသာပြန်ရလဒ်ကို ပြန်လည်ပေးပို့သည်။ `on_progress(ev)` သည် တိုးတက်မှုအဖြစ်အပျက်များကို လက်ခံပြီး အဖြစ်အပျက်ဖီးလ်များမှာ `kind`၊ `done`၊ `total`၊ `hit`၊ `fail`၊ `out` နှင့် `msg` တို့ဖြစ်သည်။ မော်ဂျူးသည် `progressRender(plain, out)` ကိုလည်း ထုတ်လွှတ်ပြီး တိုးတက်မှုပြသမှု ပြန်လည်ခေါ်ဆိုမှုကို ပြန်လည်ပေးပို့သည်။
- `cmd/site.js`：`site(cwd)` သည် ဘာသာပြန်ပြန်လည်ခေါ်ဆိုမှုနှင့် ကွန်ပုန့် ထုတ်ဝေရေးပြန်လည်ခေါ်ဆိုမှုများကို ချိန်ညှိထားသော ဆိုက်တည်ဆောက်ရေးလုပ်ငန်းကို ပြန်လည်ပေးပို့ပြီး ဆက်လက်ချိတ်ဆက်သတ်မှတ်ကာ `build()` ကို ခေါ်ဆိုနိုင်သည်။

ရွေးချယ်စရာ မူလတန်ဖိုးများကို `@webc.site/cli/const.js` တွင် စုစည်းထားပြီး `DEFAULT_UI_DIR`၊ `DEFAULT_FROM`၊ `DEFAULT_OUT`၊ `DEFAULT_DL_OUT`၊ `DEFAULT_PUB_OUT`၊ `DEFAULT_DEST`၊ `DEFAULT_PKG`၊ `DEFAULT_SUFFIX` နှင့် `DEFAULT_RETRY` တို့ ပါဝင်သည်။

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
