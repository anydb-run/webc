# @webc.site/cli

`webc` CLI tool တစ်ခုဖြစ်ပြီး component scaffold ဖန်တီးခြင်း၊ hot reload debug၊ အဆင့်နှစ်ဆင့် standalone Web component build၊ npm မလိုအပ်သော component download/install၊ multilingual translation compile နှင့် Web/Lynx production packaging တို့ကို တာဝန်ယူသည်။

အခွဲ command တစ်ခုစီကို module အဖြစ် path ဖြင့် export ထားပြီး Node သို့မဟုတ် Bun script တွင် programmatic မှ ခေါ်ဆိုနိုင်သည်။

## Install

global CLI tool ကို install ပါ (မိန့် [Bun](https://bun.sh/) ကို အရင် install လုပ်ထားရမည်)။

```sh
bun i -g @webc.site/cli
```

## Usage

component တစ်ခုကို create လုပ်ပြီး preview ဖြင့်ကြည့်ရှုခြင်း သို့မဟုတ် full showcase site ကို ဖန်တီးခြင်း။

```sh
# `ui/Alert` အောက်တွင် component၊ style၊ i18nစာလုံးများနှင့် preview template များ ဖန်တီးပါ
webc new Alert

# library showcase site အတွက် dev server ကို စတင်ပါ
webc dev

# component တစ်ခုချင်း debug server ကို စတင်ပြီး Lynx bundle service နှင့် desktop container တို့ကို တစ်ပြိုင်နက် ထည့်သွင်းပါ
webc dev Copy --lynx --desktop
```

အဆင့်နှစ်ဆင့်ဖြင့် npm မလိုအပ်သော standalone component ကို build လုပ်ပြီး target directory သို့ download ပါ။

```sh
# အဆင့်၁: `ui/` ကို readable၊ relative path၊ npm မလိုအပ်သော download လုပ်နိုင်သော component အဖြစ် compile ပါ (`dist/dl`)
webc dl

# အဆင့်၂: `dist/dl` မှ CDN/npm publish အတွက် minified နှင့် online URL import နိုင်သော build output ဖန်တီးပါ (`dist/pub`)
webc pub

# default npm CDN မှ `Copy` နှင့် ၎င်း dependency component များကို `src/ui` သို့ download ပါ (`package.json` မပြောင်းလဲပါ)
webc add Copy

# လိုအပ်သလို သတ်မှတ်ဘာသာစကားကိုသာ download လုပ်ပြီး source သို့မဟုတ် output directory ကို ကိုယ်တိုင် set နိုင်သည်
webc add I18n --lang zh,en -o public/ui --from https://example.com/c/Copy.js
```

site အားလုံး သို့မဟုတ် dual-target app ကို translate လုပ်ပြီး build ပါ။

```sh
# `.nt` syntax ကို validate လုပ်ပြီး `@i18n.site/sdk` ဖြင့် incremental translation ကို ဆောင်ရွက်ပါ
webc tran

# dual-target i18n bundle များကို `dist/i18n` သို့ compile လုပ်ပါ
webc i18n --target all

# i18n bundle များကို compile လုပ်ပြီး Web နှင့် Lynx production build output များကို ဖန်တီးပါ
webc build --target all

# standalone showcase site ကို build လုပ်ပါ (`/c/` online component package ကို တစ်ပြိုင်နက် export လုပ်သည်)၊ local preview service ကိုလည်း တစ်ပြိုင်နက် စတင်နိုင်သည်
webc site --preview
```

## ကွန်မန်းလိုင်း ပါရာမီတာများ

### `new <name>`

သတ်မှတ်ထားသော component directory အတွင်း pure functional component scaffold ကို ဖန်တီးသည်။

- `<name>`: မဖြစ်မနေ positional argument၊ component အမည်
- `--ui-dir`：ကွန်ပိုနင့်လိုင်ဘရာရီ၏ အမြစ်ဒိုင်ရက်တိုရီ၊ ပုံမှန်အားဖြင့် `ui`
- `--from`：ရင်းမြစ်ဘာသာစကားကုဒ်၊ ပုံမှန်အားဖြင့် `zh`

### `dev [comp]`

component တစ်ခုချင်း သို့မဟုတ် full showcase site ၏ dev server ကို စတင်သည်။

- `[comp]`: optional component အမည်၊ မဖော်ပြပါက full site showcase service ကို စတင်မည်
- `--ui-dir`：ကွန်ပိုနင့်လိုင်ဘရာရီ၏ အမြစ်ဒိုင်ရက်တိုရီ၊ ပုံမှန်အားဖြင့် `ui` ဖြစ်သည်
- `--from`：ရင်းမြစ်ဘာသာစကားကုဒ်၊ ပုံမှန်အားဖြင့် `zh`
- `--port`: Web debug port၊ default `3000` (Lynx service သည် `port + 1` ကို အသုံးပြုသည်)
- `--host`：နားထောင်မည့် ဟိုက်စ်အက်ဒရက်စ်၊ ပုံမှန်အားဖြင့် `127.0.0.1`
- `--lynx`: Lynx compile dev server နှင့် `/_webc_reload` auto-reload channel ကို တစ်ပြိုင်နက် စတင်ပါ၊ default `false`
- `--desktop`: Lynx debug ကို ဖွင့်ပြီး `desktop/lynxtron` desktop debug host ကို စတင်ပါ၊ default `false`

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
- `--from`: component source၊ npm package အမည်၊ local directory သို့မဟုတ် remote HTTP address တို့ကို accept လုပ်သည်၊ default `@webc.site/ui`
- `-o, --out`：ရှာဖွေထားသော ဒေတာများကို ရေးသွင်းမည့် ဒိုင်ရက်တိုရီဖြစ်ပြီး၊ ပုံမှန်အားဖြင့် `src/ui` ဖြစ်သည်
- `--lang`: download လုပ်မည့် language code စာရင်းကို သတ်မှတ်ပါ (fallback source language ကို အမြဲ ထိန်းသိမ်းသည်；မဖော်ပြပါက available language အားလုံးကို download လုပ်မည်)
- `--force`: local manual edit များ ရှိနေပါက force overwrite လုပ်ပါ၊ default `false`

### `site`

publish လုပ်နိုင်သော static component showcase site ကို build လုပ်ပြီး ဘာသာစကားတစ်ခုချင်းစီအောက်တွင် component list JSON နှင့် Markdown doc များကို output လုပ်ကာ `/c/` တွင် standalone publish package ကို mount လုပ်သည် (`/c/dl/` ပါဝင်သည်)။

- `--ui-dir`：ကွန်ပိုနင့်လိုင်ဘရာရီ၏ အမြစ်ဒိုင်ရက်တိုရီ၊ ပုံမှန်အားဖြင့် `ui`
- `--site-dir`：စာမျက်နှာ၏ဆော့စ်ကုဒ်ဒိုင်ရက်တိုရီ၊ ပုံမှန်တန်ဖိုး `site`
- `--from`：ရင်းမြစ်ဘာသာစကားကုဒ်၊ ပုံမှန်တန်ဖိုး `zh`
- `--out`：ထုတ်လွှတ်မည့်ဒိုင်ရက်တိုရီ၊ ပုံမှန်တန်ဖိုး `dist/site`
- `--suffix`：အကြောင်းအရာဟက်ရှ်ပါဘာသာစကားပက်ကေ့ချ်ဖိုင်နာမည်၏နောက်ဆက်တွဲ၊ ပုံမှန်တန်ဖိုး `.js`
- `--s3`：ထုတ်လုပ်မှုဘာသာစကားပက်ကေ့ချ်များကို [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) မှတစ်ဆင့်အော်ဘ်ဂျက်သိုလှောင်မှုသို့တင်သည်၊ ပုံမှန်တန်ဖိုး `false`
- `--tran`：တည်ဆောက်မှုမစတင်မီ `tran` အပိုင်းလိုက်ဘာသာပြန်ကိုအရင်လုပ်ဆောင်သည်၊ ပုံမှန်တန်ဖိုး `false`
- `--preview`：တည်ဆောက်ပြီးနောက်ဒေသခံ HTTP ကြိုတင်ကြည့်ရှုမှုဝန်ဆောင်မှုကိုစတင်သည် (SPA ပြန်လည်သုံးစွဲမှုပါဝင်သည်)၊ ပုံမှန်တန်ဖိုး `false`
- `--port`：ဒေသခံကြိုတင်ကြည့်ရှုမှုပို့တ်၊ ပုံမှန်တန်ဖိုး `4173`
- `--host`：ဒေသခံကြိုတင်ကြည့်ရှုမှုဟိုက်စ်တန်းလိပ်စာ၊ ပုံမှန်တန်ဖိုး `127.0.0.1`

### `i18n`

ဒိုင်ရက်တိုရီအတွင်းရှိကော်ပိုနင့်အားလုံး၏စကားလုံးအပိုင်းများကိုရှာဖွေပြီး ဖွံ့ဖြိုးတိုးတက်မှုအခြေအနေတွင်ကော်ပိုနင့်မော်ဂျူးအလိုက် သို့မဟုတ်ထုတ်လုပ်မှုအခြေအနေတွင်အကြောင်းအရာဟက်ရှ်အလိုက်ဘာသာစကားပက်ကေ့ချ်များကိုဖန်တီးသည်။

- `--dir`：ရှာဖွေမည့်ဒိုင်ရက်တိုရီအစဉ်၊ ပုံမှန်တန်ဖိုး `['ui']`
- `--from`：ပြန်လည်သုံးစွဲမည့်ရင်းမြစ်ဘာသာစကားကုဒ်၊ ပုံမှန်တန်ဖိုး `zh`
- `--target`：ဖန်တီးမှုပစ်မှတ်၊ `web`၊ `lynx` သို့မဟုတ် `all` ကိုထောက်ပံ့သည်၊ ပုံမှန်တန်ဖိုး `web`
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
- `--retry`：အချို့ဖိုင်များ အောင်မြင်မှုမရှိသည့်အခါ အလိုအလျောက် ပြန်ကြားပေးမည့် ပြန်လည်ကြိုးစားမှုအကြိမ်ရေ၊ ပုံမှန်အားဖြင့် `1`

### `build`

ထုတ်လုပ်မှုဘာသာစကားပက်ကေ့ချ်များကိုဖန်တီးခြင်း၊ `$i18n` အဆစ်အပြတ်သဘောတရားပင်များအစားထိုးခြင်းနှင့် Rsbuild နှစ်ဖက်စလုံးတည်ဆောက်ခြင်းတို့ကိုလုပ်ဆောင်သည်။

- `--entry`：ဝင်ပေါက်ဖိုင်လမ်းကြောင်း၊ မဖော်ပြပါကပထမဆုံးကော်ပိုနင့်အောက်ရှိ `demo/_.js` သို့မဟုတ် `_.js` ကိုအလိုအလျောက်ရှာဖွေသည်
- `--dir`：စကားလုံးအပိုင်းများရှာဖွေမည့်ဒိုင်ရက်တိုရီအစဉ်၊ ပုံမှန်တန်ဖိုး `['ui']`
- `--from`：ရင်းမြစ်ဘာသာစကားကုဒ်၊ ပုံမှန်တန်ဖိုး `zh`
- `--target`：တည်ဆောက်မှုပစ်မှတ်၊ `web`၊ `lynx` သို့မဟုတ် `all` ကိုထောက်ပံ့သည်၊ ပုံမှန်တန်ဖိုး `web`
- `--suffix`：ထုတ်လုပ်မှုဘာသာစကားပက်ကေ့ချ်၏နောက်ဆက်တွဲ၊ ပုံမှန်တန်ဖိုး `.js`
- `--out`：ထုတ်လွှတ်မည့်အမြစ်ဒိုင်ရက်တိုရီ၊ ပုံမှန်တန်ဖိုး `dist`
- `--s3`：ဘာသာစကားပက်ကေ့ချ်များကိုအော်ဘ်ဂျက်သိုလှောင်မှုသို့တင်ပြီးအွန်လိုင်း URL များကိုဝင်ပေါက်ကိန်းရွယ်ထဲသို့ထည့်သွင်းသည်၊ ပုံမှန်တန်ဖိုး `false`
- `--tran`：တည်ဆောက်မှုမစတင်မီ `tran` ကိုအလိုအလျောက်လုပ်ဆောင်သည်၊ ပုံမှန်တန်ဖိုး `false`
- `--desktop`：Lynx ထုတ်ကုန်များကိုတစ်ပြိုင်နက်တည်ဆောက်ပြီး `main.lynx.bundle` ကို `desktop/lynxtron` သို့ကူးယူသည်၊ ပုံမှန်တန်ဖိုး `false`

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

`--s3` ကိုဖွင့်ပါက [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) ဖြင့်အကြောင်းအရာဟက်ရှ်အလိုက်ဘာသာစကားပက်ကေ့ချ်များကိုတင်သည်၊ `--suffix` ဖြင့်အမျိုးအစားချဲ့ထွင်ချက်ပါသောအော်ဘ်ဂျက်သို့မဟုတ်နောက်ဆက်တွဲမရှိသောအော်ဘ်ဂျက်တို့ထဲမှမည်သည့်အရာကိုရေးမည်ကိုဆုံးဖြတ်သည်။
