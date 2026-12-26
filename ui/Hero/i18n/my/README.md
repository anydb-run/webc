# မူလစာမျက်နှာ ပထမပြဇာတ် အလိုအလျောက်ပြုပြင်ညီ layout

ပရစ်ဂျ်ဘော အကျယ်ပြားသောအခါ ဘယ်ဘက်တွင် ခေါင်းစဉ်၊ အတိုအကျဉ်းနှင့် action button တွေကို တန်းစီထားပြီး ညာဘက်တွင် logo ထားသည်။ ပရစ်ဂျ်ဘော အကျဉ်းသောအခါ logo နှင့် ခေါင်းစဉ်ကို အတူတကွ အလယ်တန်းစီထားပြီး အတိုအကျဉ်းနှင့် button တစ်ခုတစ်ရိုးစီ ဖြစ်သည်။ layout ပြောင်းလဲသောအခါ မူလ node နှင့် animation တိုးတက်မှုကို ထိန်းသိမ်းသည်။

## ချိတ်ဆက်သုံး နမူနာ

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">AI အတွက် ဖန်တီးထားသော development paradigm အသစ်</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Component အားလုံး</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Documentation</a>
      </div>
    </div>
  </div>
</section>
```

## အသုံးပြုမှု အဓိကချက်များ

- component သည် style တစ်ခုတည်းသာ ပေးပြီး mount function မလိုအပ်ပါ။ logo သည် ပုံရိပ်ဖြစ်နိုင်သလို canvas ပါသော container ဖြစ်နိုင်သည်။ interaction နှင့် cleanup သည် အသုံးပြုသူဘက်တွင်သာ။
- အတိုအကျဉ်းနှင့် action area တို့ ချို့မရောနိုင်ပါ။ ပရစ်ဂျ်ဘော အကျဉ်းသောအခါ button ၂ ခု အတူတူအကျယ်ဖြစ်ပြီး button တစ်ခုတည်းဆိုလျှင် action area အားလုံးဖြည့်သည်။ ရှည်လျားသော စာသားများ အလိမ်နိုင်သည်။
- root node တွင် `--hero-title` နှင့် `--hero-title-sm` ကို သတ်မှတ်ပြီး ပရစ်ဂျ်ဘော အကျယ်/အကျဉ်းတွင် ခေါင်းစဉ် font size ကို ညှိသည်။ main button သည် `--bg-main` ကို ဆက်လက်အသုံးပြုသည်။

## ဘရန်းဒ် ဝေါ်မာတ်ကို အသုံးပြုခြင်း

ရင်းမြစ် node သို့ `Branded` ထည့်ပါ။ `<h1><span>ဖွင့်လှပ်အမည်</span></h1>` ဖြင့် heading text ကို ထိန်းသိမ်းကာ `--hero-aspect` ကို wordmark aspect ratio အဖြစ် သတ်မှတ်ပါ။ Wordmark SVG source ကို JS `?raw` ဖြင့် import လုပ်ပြီး [Word3d](../../../Word3d/i18n/zh/README.md) သို့ ပေးပို့သည်။ `--hero-word` ကို အသုံးမပြုတော့ပါ။ Narrow screen တွင် total width မှ gap ကို ချေကွယ်ကာ (wordmark aspect ratio + 1) ဖြင့် စားလိုက်ပါက icon နှင့် wordmark နှစ်ခု၏ height တူညီခြင်း ကို ရရှိပါမည်။ Icon ၏ အဘက်ဘက် သာမန် transparent padding ရှိပါက `--hero-inset` ဖြင့် single-side padding ratio ကို သတ်မှတ်ပါ။ Wide screen တွင် icon ကို left side content height အရ ချထားပြီး space မလုံလောက်ပါက size ကို အသုံးပြုပါ။ Print နှင့် forced color mode တွင် မူလ title ကို ပြသမည်။

`--hero-wide` နှင့် `--hero-narrow` တို့သည် အသီးသီး တရုတ်ဘာသာ wide-screen စာသားဒေသနှင့် narrow-screen စာအုပ်စုအားလုံး၏ အမြင့်ဆုံးအကျယ်ကို ထိန်းချုပ်သည်။ ဆောင်ခံကြောင်းသည် `--hero-ink` နှင့် `--hero-edge` ဖြင့် စာလုံးမျက်နှာပြင်နှင့် အောက်နားအရောင်ကို ထိန်းချုပ်သည်။ Template သည် root node တွင် လက်ရှိဘာသာပြန်အရှည်အရ `--hero-chars` ကို first-screen initial value အဖြစ် ပေးအပ်သည်။ `heroView` ကို ဖွင့်ပါက pure-script component [textFit](../../../textFit/i18n/zh/README.md) ကို တစ်ပြိုင်နက် mount လုပ်ပြီး၊ offscreen canvas ဖြင့် မှတ်တမ်းတင်ကာ dynamic programming မှတစ်ဆင့် ဘာသာတစ်ခုချင်းအတွက် အကျယ်နှင့် အကောင်းဆုံးတည့်ဆွဲသော `--hero-size` ကို အလိုအလျောက် တွက်ချက်သည်။ တရုတ် full-width စာလုံး အနိမ့်ဆုံး ၁၆ px၊ narrow-screen အမြင့်ဆုံး ၂၂ px၊ wide-screen အမြင့်ဆုံး ၂၆ px၊ အတိုတန်းများသည် စာလုံးအကြား အပလတ်ဖြင့် တည့်တန်းစေသည်။

Icon နှင့်အတူ ရွေ့လျားမှု လိုအပ်ပါက [3D wordmark](../../../Word3d/i18n/zh/README.md) ၏ title structure ကို အသုံးပြုပါ။ Static fallback image ကို [Stage3d](../../../Stage3d/i18n/zh/README.md) မှ JS ဖြင့် ပေးပို့ပြီး လိုအပ်ချက်အရ mount လုပ်ပါ။ [3D text](../../../Text3d/i18n/zh/README.md) သည် reading order ဖြင့် stroke ဆွဲပြီး wordmark နှင့်အတူ color fill လုပ်သည်။ Dynamic effect ကို ဖုန်းရန်မည်က မူလ text ကို ပြသမည်။
