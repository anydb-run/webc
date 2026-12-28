# ဝဘ်ဆိုက် မူလစာမျက်နှာ ၃D လိုဂို

ပြားပုံရိုးနှုန်းချဆွဲခြင်း၊ ထိတ်လိုက်ဖြတ်ပိုင်းခြင်း၊ သဲရည်အလွှာကြားတွင်းသို့ အရောင်ရော်သွင်းခြင်း၊ ၃D မျဉ်းကွန်တွန်းဆွဲခြင်း၊ အဓိမျက်နှာသို့ အရောင်ရော်သွင်းခြင်း တို့နှင့်၊ ထို့နောက် ထိတ်လိုက်ဖြတ်ဝင်ခြင်း၊ ပြန်ပေါ့နားလိပ်ခြင်းနှင့် နှိပ်ပြီးပြန်ဖွင့်ခြင်းတို့ပါဝင်သော ၃D လိုဂိုကို ပံ့ပိုးပေးသည်။ [Stage3d](../../../Stage3d/i18n/zh/README.md) မှတစ်ဆင့် တစ်သက်သားပုံနှင့် ခေလ်ဗတ် အကြား ပြောင်းရွှေ့ပြီး၊ [wgpu](../../../wgpu/i18n/zh/README.md) ကိုအခြေခံ၍ WebGPU ဖြင့် ရင်ဒါချက်လုပ်သည်။ ဂျစ်ဒေဝစ်မရရှိနိုင်ပါက သို့မဟုတ် ရွေ့လျားမှုနည်း့ထားသည့်သင်္နျေားဖွင့်ထားလျှင် အတွင်းအဆက် SVG ကိုပြသမည်။

ကွန်တိနာတွင် `Stage3d` နှင့် `Logo3d` ကို တစ်ပြိုင်နက်ကြောင်းပြရပြီး canvas ကို ပထမ child element အဖြစ် ထားကာ style ဖြင့် ကွန်တိနာအကျယ်ကို သတ်မှတ်သည်။ Fallback SVG ကို JS `import` မှတစ်ဆင့် [Stage3d](../../../Stage3d/i18n/zh/README.md) သို့ သွင်းပို့ပြီး၊ reduced motion အခြေအနေ၊ WebGPU မရသည့်အခြေအနေ သို့မဟုတ် အမှားဖြစ်ပေါ်ချိန်တွင်သာ mount လုပ်သည်။

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// option: 3D word logo ကို sync drive လုပ်ခြင်း
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`: `host` သည် canvas ပါသော container ဖြစ်ပြီး၊ `companion` သည် option companion component ဖြစ်သည် (ဥပမာ [3D word logo](../../../Word3d/i18n/zh/README.md))။
- Logo ကို တစ်ပြိုင်နက်တည်း ပို့လိုက်သည့်အခါ main title နှင့် description တစ်ပြိုင်နက် ဆဲချသွားပြီး hollow baseline က ဆဲချမှုနှင့်အမျှ ချေသွားသည်။ Draft layer က မူနေရာတွင် သင်္ကောက်မျဉ်းများ ချကာ၊ ပြီးနောက် အနိမ့်သော mid-layer shim နှင့် ပိုမိုမြင့်သော သင်္ကောက်မပါသည့် hollow upper skeleton ကို ချတင်ပြီး staggered လှိုင်းဖြင့် အရည်သွင်းကာ draft layer ပေါ် ပြန်ကျသည်။ Icon ကို နှိပ်လျှင် ပြန်ဖွင့်သည်။ စာလုံးများ၏ စုစုပေါင်းအချိန်ကို [animation timeline](../../js/timing.js) ရှိ `TITLE_DRAW` တွင် နှုတ်ထိန်းနိုင်ပြီး icon ပျံဝင်အရှိန်ကို မပြောင်းလဲပါ။
- idempotent unmount function `unmount()` ကို return လုပ်သည်၊ invoke ပြီးသည့်အခါ loop ရပ်တန့်ပြီး၊ pointer ကို unbind လုပ်ကာ GPU resource ကို release လုပ်သည်။
