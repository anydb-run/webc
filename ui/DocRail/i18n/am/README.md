# ከላይኛው የመሪ መስመር ጋር ቦታውንና ቁመቱን የሚያስተካክል የሚያጣብቅ ጎን ማዕዘን

ለጎን ማዕዘኑ `.DocRail` ይጨምሩ፣ ከዋናው ይዘት ጋር በአጠገብ ይቀመጣል። ገጹን ሲያንቀሳቅሱ፣ ጎን ማዕዘኑ ከመሪ መስመሩ በታች ይቆማል፤ ይዘቱ ከመጠን በላይ ሲረዝም ደግሞ በተናጠል ሊንቀሳቀስ ይችላል።

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- `--nav-top` የማጣብቂያ ቦታውን ይቆጣጠራል፤ በነባሪ 82px ይይዛል።
- `--rail-gap` በታችኛው የሚቀረውን ባዶ ቦታ ይቆጣጠራል፤ በነባሪ 20px ይይዛል። ከፍተኛው ቁመት ከ`100dvh` ውስጥ እነዚህን ሁለት ርቀቶች በመቀነስ ይሰላል።
- [Menu](https://webc.site/zh/ui/Menu) እና [Timeline](https://webc.site/zh/ui/Timeline) የጎን ማዕዘን ቅርጸትን ይዘዋል። የብዙ ኮሉምን አወቃቀር ከ[DocGrid](https://webc.site/zh/ui/DocGrid) ጋር ሊጠቀም ይችላል።
