# စာသားကို နှုန်းနှင့် grapheme ဖြင့် ခွဲခြားခြင်း

layout နှင့် character-by-character animation တို့သည် segment ပိုင်းခြားနိယမ်တစ်ခုလုံးကို ကပ်ယူအသုံးပြုပြီး မူရင်းစာသားရှိ whitespace၊ punctuation နှင့် position တို့ကို ထိန်းသိမ်းထားသည်။ အခွံမပါ ဖြတ်သားစာပုံစံသည် နှုန်းအဆင့်ဖြင့် ဖော်ပြရန် သင့်တော်ပြီး၊ combining diacritical mark နှင့် emoji သည် grapheme အဆင့်ဖြင့် ဖော်ပြရန် သင့်တော်သည်။

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

ရန်နှင့်နှစ်ခုလုံးသည် မူရင်းစာသားနှင့် optional language tag ကို လက်ခံပြီး iterable ဖြစ်သော segment ခွဲခြားရလဒ်ကို ပြန်ဆင့်ပေးသည်။ segment တစ်ခုစီ၏ `segment` သည် မူရင်းစာသား၏ ပိုင်းအစတစ်ခု ဖြစ်ပြီး၊ `index` သည် စတင်နေရာ ဖြစ်သည်။ `index + segment.length` ကို သုံး၍ နိဂုံးနေရာ ရနိုင်ပြီး၊ text node ၏ `Range` သို့ တိုက်ရိုက်ပေးသွင်းနိုင်သည်။ နှုန်းအလိုအရ ခွဲခြားသည့်အခါ `isWordLike` ကို ဖတ်ရှု၍ နှုန်းဖြစ်မဖြစ် ကြည့်ရှုနိုင်သည်။

လွတ်ရိုင်း string သည် segment သုညကို ပေးမည်။ Language tag သည် ဗလာ သို့မဟုတ် မှားယွင်းပါက၊ runtime environment ၏ default language ကို အသုံးပြုမည်။ Environment တွင် `Intl.Segmenter` မရှိပါက `undefined` ကို ပြန်ဆင့်ပေးပြီး၊ caller သည် fallback behavior ကို ဆုံးဖြတ်မည်။ ဥပမာ - font size adaptation သည် code point အလိုအရ လမ်းကြောင်းပြတ်သိမ်းပြီး၊ word-by-word animation သည် whitespace အလိုအရ ခွဲခြားသည်။ ၎င်းတို့သည် အခွံမပါ ဖြတ်သားစာကို ကွဲလဲစေခြင်းကို တားဆီးသည်။

granularity တစ်ခုစီသည် နောက်ဆုံးအသုံးပြုခဲ့သော language ၏ segmenter ကိုသာ reuse လုပ်သည်။ Language ပြောင်းလဲခြင်းသည် ပြန်ဆင့်ပေးပြီးသား ရလဒ်များကို မပြောင်းလဲပါ။ Component သည် မူရင်းစာသားကို မသိမ်းရှိထားသဖြင့်၊ cleanup မလိုအပ်ပါ။
