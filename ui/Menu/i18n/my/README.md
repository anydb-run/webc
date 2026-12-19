# အပေါ်တင်ချိတ် မုတ်ဘက်ဘောင် နေဗီဂေးရှင်းမီနူး

အပေါ်ဘက်နှင့် ဘေးဘက်မျက်နှာပြင်တို့တွင် အရိပ်မပါသော အဆက်မပြတ် အရည်ပုံစံမှန်အမိုးကာ နေဗီဂေးရှင်းပန်နယ် (အပေါ်ဘက်နေဗီဂေးရှင်းဘားကို `var(--nav-top, 68px)` ဖြင့် အတူတကွ ပိတ်/ဖွင့်နိုင်ပြီး ချောမွေ့စွာ တွဲဖက်တည်နေရာယူကာ မြင်တွေ့နိုင်သည့်ဧရိယာအမြင့်ကို ကန့်သတ်ပေးသည်)။ အတွင်းတွင် ခေါင်းစဉ်ခွဲမျဉ်း၊ အဆင့်များစွာ နှိမ့်ချထားသော စာရင်းများ (`L3`) နှင့် လက်ရှိအခြေအနေအတွက် ဘယ်ဘက်တွင် အပြာရောင်ညွှန်းမျဉ်းတို့ ပါဝင်ပြီး CSR ဒိုင်းနမစ်ရင်းဒါနှင့် SSG တဖြည်းဖြည်း ဟိုက်ဒရိတ်ရှင်းတို့ကို ပံ့ပိုးပေးသည်။

## ချိတ်ဆက်အသုံးပြုရာတွင် အဓိကအချက်များ

`[label, href, active, level]` လစ်စ့်ကို ထည့်သွင်းပေးရုံဖြင့် လင့်ခ်၏ မူလလုပ်ဆောင်ချက်ကို ထိန်းသိမ်းနိုင်သည်။ ဆိုက်အတွင်း navigation လိုအပ်ပါက `onPick(href, index, label)` ကို ထည့်သွင်းပေးပြီး ရွေးချယ်ထားသော item ကို ဦးစွာ update ပြုလုပ်မည်။ ရှိပြီးသား static menu များကို `menuHydrate` ဖြင့် တိုက်ရိုက် bind လုပ်နိုင်သည်။ unmount ခဲ့ချိန်တွင် သက်ဆိုင်ရာ cleanup function ကို ခေါ်ဆိုပါ။

## အသုံးပြုနမူနာ

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('စာတမ်း', [
  ['မြန်မြန်စတင်အသုံးပြုနည်း', '#start', true],
  ['ဖွဲ့စည်းပုံများ', '#tree', false, 3]
])

// တဖြည်းဖြည်း ဟိုက်ဒရိတ်ရှင်းပြုလုပ်သော စတေတစ်ရင်းဒါ DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## ပါရာမီတာများနှင့် အပြင်တင်ချက်များ

- `Menu(dom, onPick = null, cls = '')` သည် sidebar ကို mount ပြီး `{ root, init, setActive, unmount }` ကို return လုပ်သည်။ `cls` ကို root node ၏ class name တွင် ထပ်ဆောင်းထည့်မည်။
- `init(title, item_li)` သည် ခေါင်းစဉ်နှင့် link list တို့ကို တစ်ပြိုင်နက် update ပြုလုပ်သည်။ အချက်တစ်ခုစီသည် `[label, href, active?, level?]` ပုံစံဖြစ်ပြီး `level` သည် 2 ထက်ကြီးပါက `.L3` ကဲ့သို့သော indent class များကို အသုံးပြုမည်။ မဖော်ပြထားပါက ပထမအဆင့် item အဖြစ် ကိုင်တွယ်မည်။ title ကို empty string ထည့်ပါက title bar ကို ဖျောက်ထားမည်။
- `setActive(indexOrHref)` သည် 0 မှ စတင်သော index သို့မဟုတ် link URL အရ လက်ရှိ item ကို update ပြုလုပ်ပြီး မြင်တွေ့နိုင်သည့်နေရာအထိ scroll ပြုလုပ်မည်။
- `onPick(href, index, label)` ကို ထည့်သွင်းပေးပြီးနောက် link ကို နှိပ်မည့်အချိန်တွင် လက်ရှိ item ကို update ပြုလုပ်ကာ native navigation ကို prevent လုပ်ပြီး callback ကို ခေါ်ဆိုမည်။ callback ပြီးဆုံးပြီးနောက် navigation ကို app က ဆုံးဖြတ်မည်။
- Named export `menuHydrate(root, onPick = null)` ဖြင့် pre-rendered `.Menu` node ကို တိုက်ရိုက် ယူပြီး `[setActive, unmount]` ကို return လုပ်သည်။ node တွင် `.MenuList` မရှိပါက no-op function ကို return လုပ်မည်။
