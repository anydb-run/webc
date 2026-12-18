# የጣሪያ ማት የጎን ባር መራመጃ ሜኑ

ምንም ጠርዝ የሌለው ፈሳሽ መስታወት የጣሪያና የጎን የመራመጃ ፓነል (ውጫዊ ጥላ የለውም)፤ `var(--nav-top, 68px)` አማካይነት ከላይኛው የመራመጃ አሞሌ ጋር በመሆን ሲደረቅ/ሲጋለጥ በሙሉነት ይንቀሳቀሳል፣ የሚታየውን ክልል ከፍታም ይገድባል። በውስጡ የርዕስ መከፋፈያ መስመር፣ ብዙ ደረጃዎች ያላቸው የመግቢያ ማራከቢያዎች (`L3`) እና የአሁኑን ሁኔታ የሚያመለክት በግራ የሚገኝ ሰማያዊ መመልከቻ አሞሌ አለው፤ የCSR ዳይናሚክ ሪንደሪንግን እና የSSG ቀስ በቀስ ሃይድሬሽንን ይደግፋል።

## የአጠቃቀም ምሳሌ

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'ሰነድ',
  [
    ['ፈጣን መጀመሪያ', '#start', true],
    ['የመዝገብ መዋቅር', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// ደረጃ-በደረጃ ሃይድሬሽን የሚከናወን ስታቲክ DOM ሪንደሪንግ
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## መለኪያዎች እና ማውጣት

- የነባሪው ማውጣት `Menu(dom, title, item_li, onPick)`፤ አባላት `[label, href, active, level]` ሲሆኑ፣ `{ setItems, setActive, setTitle, unmount }` ይመልሳል
- የተሰየመ ማውጣት `menuHydrate(root, onPick)`፤ ከቀድሞ የተሪንደረውን `.Menu` ኖድ በቀጥታ ይቆጣጠራል፣ `[setActive, unmount]` ይመልሳል
