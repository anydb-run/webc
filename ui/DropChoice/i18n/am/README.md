# የቀስት አንድ-ምርጫ ወደታች ሜኑ

`webc add DropChoice`ን ያስኬዱ። በቋሚ ርዕስ አጠገብ አንድን ሁነታ ለመቀየር ተስማሚ ነው። የአሁኑ አማራጭ ሰማያዊ ጽሑፍና በግራ ወገን ያለውን SVG ቀስት ይጠቀማል፤ እንደገና ሲከፈት ፎከሱ በአሁኑ አማራጭ ላይ ይቀመጣል።

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('በስልክ መግባት', ['በፓስዌርድ መግባት', 'በSMS መግባት'], 0)
```

- `DropChoice(dom, pick_li, cls?)` የአማራጮችን ካልቦች በቅደም ተከተል ይቀበላል፤ የሚነቃው ቁልፍ መነሻ ቅርጽ `BtnIco` ነው።
- `init(title, label_li, index?)` የስክሪን ረዳት ስምን፣ የአማራጮቹን ጽሑፍንና ከዜሮ ጀምሮ የተመረጠውን ኢንዴክስን ያዘጋጃል። በመጀመሪያ ጊዜ የመጀመሪያው አማራጭ በራሱ ይመረጣል። ቋንቋ ሲቀየር ኢንዴክሱን ማስወገድ ምርጫውን ሊጠብቅ ይችላል።
- ከተመረጠ በኋላ ሜኑው ይዘጋልና ተዛማጁ ካልብ ይጠራል። የላይና የታች አቅጣጫ ቁልፎች ፎከሱን ያንቀሳቅሳሉ፣ Esc ደግሞ ምርጫውን ይሰረዛል። `unmount()` ቁልፉን፣ ፓነሉንና ማዳመጫዎቹን ያስወግዳል።
- ለአንድ ጊዜ ተግባር [DropMenu](https://webc.site/zh/ui/DropMenu)ን ይጠቀሙ፤ ለየምልክቶች ጥቅል ደግሞ [DropGrid](https://webc.site/zh/ui/DropGrid)ን ይጠቀሙ።
