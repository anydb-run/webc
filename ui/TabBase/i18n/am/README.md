# ገጽታውን በራስዎ ማላመድ የሚቻልበት የመለያ መሪ

[Tab](https://webc.site/zh/ui/Tab) እና [TabLine](https://webc.site/zh/ui/TabLine) የተመረጠውን ሁኔታ እና የኪቦርድ አሠራሮች በጋራ ይጠቀማሉ። ለመለያ መሪ ሲጠቀሙ በቀጥታ መጠቀም ይችላሉ።

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'ቀን'], ['week', 'ሳምንት']],
  'day',
  (value, keyboard) => show(value)
)
```

- እያንዳንዱ አባል በቅደም ተከተል እሴት፣ መለያ እና አማራጭ የሆነውን `render(button, label)` ይይዛል። የማሳየት ጥሪው የማጽዳት ፋንክሽንን መመለስ ይችላል።
- በግራና በቀኝ የአቅጣጫ ቁልፎች በዙር ይቀያየራል፤ `Home` እና `End` ደግሞ የመጀመሪያውንና የመጨረሻውን አባል ይመርጣሉ። የመለያ ቁልፎች `.TabBtn`ን ይጠቀማሉ፤ ሲመረጡም `.A` ይጨመራል።
- `setVal(value, false)` ሲቀያየር አራተኛውን መለኪያ `onChange(value, keyboard)` አያነሳም። አምስተኛው መለኪያ `onSelect(value, index, previous)` ውጫዊውን እይታ ለማመሳሰል ይጠቅማል፤ በመነሻ ጊዜ እና በዝምታ ለውጥ ጊዜም ይሠራል። በመጀመሪያው ጥሪ የቀደመው አባል ኢንዴክስ `-1` ነው።
- `setLabels(labels)`ን በመጠቀም መለያዎቹን በቦታው ያዘምኑ፤ ሲያስወግዱ `unmount()`ን ይጠቀሙ።

## መለኪያዎች እና የሚያወጡት

- `TabBase(dom, item_li, active_val, onChange, onSelect)` `{ nav, setVal, setLabels, unmount }`ን ይመልሳል። `item_li` ውስጥ እያንዳንዱ አባል `[value, label = '', render?]` ነው፤ `render(button, label)` የማጽዳት ፋንክሽንን መመለስ ይችላል። `active_val` ከሌለ የመጀመሪያውን አባል ይመርጣል።
- `onChange(value, keyboard)` ተጠቃሚው ሲቀይር ይነሳል፤ `keyboard` ደግሞ በኪቦርድ ለውጥ እንደተደረገ ያመለክታል። `onSelect(value, index, previous)` በመነሻ፣ በተጠቃሚ ለውጥ እና በዝምታ ለውጥ ከተጠናቀቀ በኋላ ይነሳል፤ በመነሻ የቀደመው አባል ኢንዴክስ `-1` ነው።
- `setVal(value, notify = true, keyboard = false)` የተመረጠውን እሴት ያዘምናል፤ `notify` `false` ሲሆን `onChange`ን አያነሳም። `setLabels(label_li)` በኢንዴክስ መሠረት የመለያውን ጽሑፍ ያዘምናል፤ ያልተሰጡት አባላት ግን እንደቀድሞው ይቆያሉ።
