# အိုင်ကွန်နှင့် လိုက်ညီသော ၃D ဝေါ့မာ့ခ်

ပင်မ icon နှင့် WebGPU device၊ pointer input နှင့် frame loop ကို မျှဝေပါသည်။ Wordmark နှင့် အကျဉ်းချုပ် တစ်ပြေးတည်း stroke-by-stroke ရေးဆွဲကြသည်။ ၂D base draft ပေါ်တွင် diagonal hatching ချပြီး base draft မူလအရွေ့တွင် ချိန်းကာ၊ mid-layer spacer နှင့် အထက်တွင် ပိုမြင့်သော 3D framework ကို hollow skeleton ဖြင့် မြှောက်ပြီး ထို့နောက် staggered, slowly fluid inject လုပ်ပါသည်။ Solid entity မူလအရွေ့သို့ ပြန်ကျသည့်အခါ base draft fade out ငါးပါသည်။ Hover သို့ tap လုပ်လျှင် မျဉ်းနှစ်ကြောင်းစလုံး တစ်နေရာတည်းတွင် တစ်ပြိုင်နက် မြင့်မားအနိမ့်အမြင့် ကိုက်ကြပြီး icon လည်း ထိုအတိုင်း tilt ငါးပါသည်။

```pug
.HeroRow
  .Stage3d.Logo3d.HeroMark(aria-hidden="true")
    canvas
  .H1
    h1.Stage3d.Word3d
      canvas(aria-hidden="true")
      span WebC
    .Brief= t.brief
```

```js
import word_svg from '../../ui/Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../../ui/Logo3d/js/const.js'

const unmount = Logo3d(mark, Word3d(track, word_svg, WORD_THEME))
```

Parent container တွင် `--hero-aspect` (view aspect ratio) တစ်ခုတည်းကိုသာ set လုပ်ပါ။ Wordmark SVG source code ကို `?raw` ဖြင့် JS တွင် import လုပ်ပြီး၊ color scheme နှင့် line width ကို `theme` parameter ဖြင့် pass လုပ်ကာ `--hero-word` ကို ထပ်မံအသုံးပြုတော့မပါ။ Title နှင့် အကျဉ်းချုပ် layout ကို [Hero](../../../Hero/i18n/zh/README.md) တွင် ကြည့်ပါ။

- SVG glyph လိုအပ်ချက်များ – alphabet အားလုံးကို ဘယ်မှ ညာသို့ တစ်သျေား path တွင် ပေါင်းသွင်း၊ counter ကို outer contour နှင့် ခပ်နီးနီး တွဲခိုင်း၊ absolute coordinate `M/L/H/V/Q/Z` သက်သက်သား သုံး၍ close လုပ်၊ horizontal range များ အချင်းချင်း မဖောက်ပြန်ရ။ 0%၊ 55%၊ 100% ဖြင့် color stop ၃ ချက် vertical gradient သုံးပါ။ ပထမ `<use>` တွင် `y` ဖြင့် extrude ချောထာနှင့် side wall အရောင် သတ်မှတ်၊ ဒုတိယတွင် glyph surface ဆွဲ၊ အရောင်များ ၆-နေရာ hex value သုံးပါ။
- sync ဖန်ရှင် `track(out, pose)` — [စာလုံး glyph ကိုးကွယ်မှုများ](../../../wgpu/draft/letter.js) တွင် သတ်မှတ်ထားသော offset များကို ရေးသားပြီး၊ [3D အကျဉ်းချုပ်](../../../Text3d/i18n/zh/README.md) progress (0 မှ 1) ကို ပြန်ပြပါ။
- [Formation progress](../../js/form.js) ကို default မှာ `form(out, t)` ကို ခေါ်ဆိုပါသည်၊ ထိုတွင် `t` သည် 0 မှ 1 အထိသော total progress ဖြစ်သည်။ Icon assembly သို့မဟုတ် disassembly ကို follow လုပ်လိုပါက [assembly ဖန်ရှင်](../../js/assembly.js) ဖြစ်သော `stack(out, gap, spacer, layer, frame, fill)` နှင့် `assembly(out, time, paper, face, written = 1)` ကို ခေါ်ဆိုပါ။ `assembly` သည် `FORM` ကို ပြန်ပြသောကြောင့်၊ အကျဉ်းချုပ်သို့ တိုက်ရိုက်ပေးလိုက်လျှင် writing ကို sync လုပ်နိုင်သည်။ `written` သည် ပြီးသော အချိန်ကို သတ်မှတ်သည်။
- `HATCH` သည် base hatching progress ကို control လုပ်သည်။ `GAP` နှင့် `SPACER` သည် mid-layer spacer gap နှင့် fluid injection ကို control လုပ်သည်။ `FRAME` သည် hatching မပါဝင်သော upper-layer hollow frame thickness ကို control လုပ်သည်။ `FILL` သည် main fluid level ကို control လုပ်သည်။ `LAYER` သည် character surface နှင့် base draft ကွာခြားမှုကို control လုပ်သည်။ [Projection ကိုးကွယ်မှုများ](../../js/projection.js) တွင်ရှိသော `CLEARANCE` သည် main title floating height ကိုသာ တိုးမြှင့်ပေးသည်၊ ယူနစ်မှာ character height ဖြစ်သည်။
- `SWEEP` သည် fold ဖြန့်ကျဲမှုကို ထိန်းချုပ်သည်။ `PULL`၊ `DUST` နှင့် `CLOCK` တို့သည် icon ကို နီးကပ်သော မျက်နှာဘက်ရှိ အားနှင့် အမှုန်များကို ထိန်းချုပ်ပြီး၊ ရပ်နားသောအခါ သုညသို့ ပြန်သွားသည်။
- Wordmark နှင့် 3D description သည် parallel initialization ကို support လုပ်ပါသည်၊ parameters တည်ငြိမာပြီးနောက် commit လုပ်ခြင်း မှာ ရပ်လိုက်ပါ။ Dynamic effects ပိတ်လိုက်၊ viewport အပြင်ထွက်သွားသို့မဟုတ် device ပျောက်သွားသည့်အခါ hidden glyph နှင့် complete description ပုံစံသို့ ပြန်မည်။
