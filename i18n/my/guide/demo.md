# နမူနာရေးသားခြင်းနှင့် ဒီဘက်ဂ်ဖြေရှင်းခြင်း လမ်းညွှန်

အစိတ်အပိုင်းတစ်ခုစီသည် `ui/<Comp>/demo/` အောက်တွင် ကိုယ်ပိုင်သီးခြား ကြိုတင်ကြည့်ရှုမှု ပါဝင်ပြီး backend chain မလိုတောင်းဘဲ ဘာသာစကားများစွာနှင့် ကိုက်ညီစေကာ သီးခြား ဒီဘက်ဂ်ဖြေရှင်းခြင်းနှင့် ဘရောက်ဇာ automation လက်ခံစစ်ဆေးခြင်း လွယ်ကူစေသည်။

## 1. နမူနာရေးသားမှု စံသတ်မှတ်ချက်များ (`ui/<Comp>/demo/`)

- entry file `demo/_.js` တွင် pure function `(dom) => unmount` ကို export လုပ်ထားပြီး unmount အခါ `$unRoot(wrap, [...])` ဖြင့် component၊ `i18n` subscription များနှင့် DOM node များကို သန့်စင်ရမည်။
- နမူနာစာသားများကို `demo/i18n/zh/_.nt` တွင် ရေးသားပြီး `$i18n` ဖင့် in-place refresh လုပ်ရမည် (သဘာဝဘာသာစကား string များကို hard-code လုပ်ခြင်းကို တားမြတ်ထားပြီး `demo/i18n/` မရှိသည့်အခါ component မူလ၏ `_.nt` ကို cross-boundary ပြန်အသုံးပြုခြင်းကိုလည်း မခွင့်ပြုပါ)။
- ယေဘုယ့် container layout အတွက် [ui/_demo](../../../ui/_demo/_.js) (ဥပမာ `DemoRow`၊ `DemoCol`၊ `DemoMsg`) ကို ဦးစားပေး ပြန်အသုံးပြုရမည်၊ component နမူနာအတွက် သီးသန့် style များကို `demo/_.styl` တွင် ရေးသားရမည်၊ ပြသမှုအတွက် spacing၊ background သို့မဟုတ် outer frame များကို component ကိုယ်တိုင်၏ `_.styl` ထဲသို့ ပြန်ရေးသွင်းခြင်းကို တားမြတ်ထားသည်။
- `demo/_.styl` တွင် `@import '../_.styl'` သို့မဟုတ် cross-component `@import` ရေးသားခြင်းကို တားမြတ်ထားပြီး၊ နမူနာပြမည့် component နှင့် dependency component များကို JS `import` ဖြင့် ဝင်ရောက်ခေါ်ဆိုရမည်။
- simulation data ဖင့် core state များနှင့် typical interaction များကို ပြသပြီး ထပ်တလဲလဲနှင့် အလွဲသော element များကို ရှောင်ရှားရမည် -
  - demo ထဲတွင် component အမည်၊ ရှည်လျားသော မိတ်ဆက်ချက်များ သို့မဟုတ် 「中文 / English」 ဘာသာစကားပြောင်း button များကို ထပ်တလဲလဲ မရေးရ
  - showcase site ၏ top bar တွင် [I18n](../../../ui/I18n/) ကို ပေါင်းစပ်ပြီးဖြစ်ကာ၊ component တစ်ခုချင်း debug လုပ်နေစဉ် `bun dev <Comp>` တွင် [dev.js](../../../pkg/cli/src/cmd/dev.js) သည် အပေါ်ညာထောင့်တွင် global language switcher ကို အလိုအလျောက် mount လုပ်ပေးမည်
  - modal popup အမျိုးအစား component များ (ဥပမာ [Box](../../../ui/Box/)) ကို button နှိပ်ခြင်းဖြင့် trigger လုပ်ရမည်၊ mount အချိန်တွင် အလိုအလျောက် ပေါ်လာပြီး page တစ်ခုလုံးကို ပိတ်ဆို့ခြင်း မပြုရ

## 2. Local debug command များ

- စာကြည့်တိုက်တစ်ခုလုံး၏ showcase site preview ကို စတင်ပါ (`ui/` component များနှင့် glossary entry များကို ထည့်သွင်းသို့ ပြင်ဆင်သည့်အခါ index ကို အလိုအလျောက် rebuild လုပ်ပြီး hot refresh လုပ်မည်) -

```sh
bun dev
```

- component တစ်ခုချင်း isolated preview ကို စတင်ပါ (HMR နှင့် glossary entry hot update ကို ထောက်ပံ့သည်) -

```sh
bun dev Copy
```

- ဘရောက်ဇာတွင် `http://127.0.0.1:3000` ကို တစ်သမတ်တည်း ဝင်ရောက်ပါ (`127.0.0.1` ကို အသုံးပြုပြီး `localhost` မဟုတ်)။

## 3. ဘရောက်ဇာ acceptance checklist

- console နှင့် network request များတွင် 4xx/5xx သို့မဟုတ် script exception မရှိကြောင်း စစ်ဆေးပါ။
- Desktop (`1280x800`) နှင့် mobile (`390x844`) နှစ်မျိုးစလုံးတွင် horizontal scrollbar overflow မရှိရ။
- ဘာသာစကားများ (ဥပမာ တရုတ် / အင်္ဂလိပ် / ဂျပန် / အာရဗီ RTL) ကို ပြောင်းလဲသည့်အခါ နမူနာခေါင်းစဉ်၊ ခလုတ်များနှင့် အခြေအနေစာသားများသည် နေရာတင် တစ်ပြိုင်နက် sync refresh ဖြစ်ရမည်။
- tabs၊ dropdown selection၊ popup ဖွင့်ခြင်းနှင့် Esc/overlay ဖြင့် ပိတ်ခြင်း၊ copy feedback၊ search filter နှင့် keyboard navigation တို့အားလုံး ပုံမှန် trigger ဖြစ်နိုင်ရမည်။
- card list၊ input box၊ code box နှင့် icon button များ၏ border များ တန်းကျရမည်၊ စာသားများ ညပ်ညှစ်ခြင်း သို့မဟုတ် line break ဖြစ်ခြင်း မရှိရ။
