# የታብ ገጽታዎችን የመቀየሪያ ክፍል (አማራጭ ፓነሎችንና የአካል ማስቀመጫ ቋሚነትን ይደግፋል)

በብዙ መድረኮች ላይ የሚሠራ የመለያዎች አሞሌ ክፍል፣ ጽሩ የመሄጃ መለያዎችን መቀያየር እና ይዘት ያለውን ፓነል የሚያሳይ የገጽ እይታ ይደግፋል።

## የአጠቃቀም ምሳሌ

```js
import Tab from './Tab/_.js'
import { $txt } from '@webc.site/web'

const [setVal, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## መለኪያዎች እና የመመለሻ እሴቶች

- `dom`：የሆስት ኖድን መያያዝ
- `item_li`፦ የመለያ አወቃቀር ማዕበል `[[val, label, renderPanel?], ...]`፣ ከእነዚህ ውስጥ `label` ስትሪንግ ወይም ፋንክሽን ሊሆን ይችላል
- `active_val`፦ በነባሪ የተመረጠው ነጥብ እሴት
- `onChange(val)`፦ የተመረጠው ነጥብ ሲቀየር የሚጠራ ኮልባክ
- `store_key`፦ አማራጭ የ `localStorage` የዘላቂ መከማቸት ቁልፍ ስም
- የሚመልሰው `[setVal, unmount]`፦ በእጅ ለመቀየር የሚያስችል ፋንክሽን እና የማጽዳት ፋንክሽን
