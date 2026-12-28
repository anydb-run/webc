# ሚኒማል ሪስፖንሲቭ የእሴት መያዣ እና የተወሰዱ ምዝገባ

ምንም ጥገኝነት የሌለው ንጹሕ ፈንክሽን ሪስፖንሲቭ ሲግናል መያዣ፤ የሁኔታ መያዣ፣ የተወሰዱ ስሌቶች እና የጎንዮሽ ውጤት ታስሮን ይሰጣል።

## የአጠቃቀም ምሳሌ

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## የሚያወጡት ኢንተርፌሶች

- `hook(replay = false)` `[on, emit]`ን ይመልሳል። ተመሳሳይ ኮልባክ በተደጋጋሚ ሲመዘገብ አንድ ጊዜ ብቻ ይመዘገባል። `replay` ከተከፈተ በኋላ አዳዲስ ተመዝጋቢዎች የቅርብ ጊዜውን ማዳረሻ መለኪያዎችን ወዲያውኑ ያገኛሉ
- `val(init)`：ሪስፖንሲቭ እሴት ይፈጥራል እና `[get, set, sub]`ን ይመልሳል፤ እሴቱ ሳይለወጥ ሲሆን `Object.is`ን በመጠቀም ማሳወቂያውን በራሱ ያሳልፋል
- `calc(dep_li, fn)`：በጥገኝነት ሲግናሎች ዝርዝር ላይ በመመሥረት የተወሰደ እሴትን ያሰላል፤ `[get, unmount, sub]`ን ይመልሳል
- `bind(src, fn)`：ኮልባኩን ወዲያውኑ አንድ ጊዜ ያስፈጽማል እና ለለውጥ ይመዘገባል፤ ምዝገባውን የሚያሰናብት ፈንክሽንን ይመልሳል

## ምርጫዊ ኮልባኮችን መመዝገብና መልሶ መሰረዝ

`setter(apply)` ለአንድ አማራጭ ወይም በአንድ ጊዜ ለሚተኩ የኮልባኮች ስብስብ የመመዝገቢያ ፈንክሽን ይፈጥራል፣ ለምሳሌ `let onError` እና `const setOnError = setter((fn) => (onError = fn))`። `setOnError(fn)`ን መጠቀም የዚህን መመዝገብ የመሰረዝ ፈንክሽንን ይመልሳል። ተመሳሳይ ፈንክሽንን በተደጋጋሚ ሲያደርጉ የቀድሞው የመሰረዝ ፈንክሽን አዲሱን መመዝገብ አያስወግድም። `setOnError(null)` ኮልባኩን ያጸዳዋል። በብዙ መለኪያዎች ሲመዘገብ `apply` ሁሉንም መለኪያዎች በዋናው ቅደም ተከተል ይቀበላል፣ በመሰረዝ ጊዜም መላው ስብስብ ይጠፋል።

## ለአንድ ጊዜ ጥሪ የሚውሉ አማራጮች

`optionsNew(define, defaults)` ለእያንዳንዱ ጥሪ የተለየ አማራጭ ይፈጥራል። `define(update)` የተሰየሙ የስብስብ ዘዴዎችን ይመልሳል፣ `update` ደግሞ የአሁኑን ኢንስታንስ ያዘምናል እና ይመልሰዋል። አጠቃቀሙን [Markdown ማቅረቢያ](https://webc.site/zh/ui/markdown) ላይ ይመልከቱ።

## በታብዎች መካከል ማስተላለፍ

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` የዳራውን የመጀመሪያ `BroadcastChannel` ይጠቀማል። `post(data)` ለተመሳሳይ ምንጭና ስም ያለውን ቻናል የሚከተሉ ሌሎች ኢንስታንሶችን መልእክት ይልካል። ይህ ኢንስታንስ ራሱ የላከውን መልእክት አይቀበልም። `on(fn)` የመለቀቅ ፈንክሽን ይመልሳል፣ `close()`ም ቻናሉን ይዘጋል።
