# ቀላል የሁለት-ወገን ምናባዊ የተደራረበ የስክሮል ባር መያዣ

የመደበኛውን የስክሮል ባር በመደበቅ፣ በቁመትና በርዝመት ሁለቱም ዘንጎች ላይ የሚንሳፈፍና ሊጎተት የሚችል ሰሌዳ ይሳልጣል፤ ከWeb እና ከLynx `scroll-view` ጋር ይጣጣማል።

## የመጠቀም ምሳሌ

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## መለኪያዎች እና የሚመለሱ እሴቶች

- `dom`፦ ውጫዊው፣ ቁመት ወይም ስፋቱ የተወሰነ የማስኬያ ኖድ
- `axis`፦ የስክሮል አቅጣጫ፣ `'v'`（ቁመት）ወይም `'h'`（ርዝመት）
- `cls`፦ ተጨማሪ የስልት ስም
- `[inner, unmount, sync]` ይመልሳል፦ የይዘት መያዣ፣ የማስወገድ ፈንክሽን እና የመለኪያዎችን እንደገና የሚያስላ ፈንክሽን
