# ሞዳል ፑፕ-አፕ (ማስከለያ፣ የመዝጊያ ቁልፍ እና በ `Esc` መዝጋትን ይደግፋል)

ለመሃል ለማደራጀት የሚውል ጠርሙስ ያለው ሞዳል ለውሳኔ፤ የካርድ ይዘትን እና የመዝጊያ ኮልባክን ማላመድ ይደግፋል።

## የመጠቀም ምሳሌ

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'የማሳሰቢያ ይዘት')
  $add(card, title)
  return () => {}
})
```

## የመለኪያዎች ማብራሪያ

- `render(card, boxClose)`：የፑፕ-አፑን ይዘት ያስገባል እና የማጽዳት ኮልባክን ሊመልስ ይችላል
- `dom`：የመስፈሪያው ዒላማ ኮንቴይነር፤ በነባሪ `$root()` ይጠቀማል
- `cls`：ለሥር ጫፍ `.Box` የሚጨመር ተጨማሪ ክላስ (ለምሳሌ `Wide` ለሰፋ ያለ ፑፕ-አፕ)
- `onClose`：ፑፕ-አፑ ከተዘጋ በኋላ የሚሰጥ የማሳወቂያ ኮልባክ
- `closable`：ማስከለያ፣ የላይኛው ቀኝ ጥግ ቁልፍ እና በ `Esc` መዝጋትን መፍቀድ ወይም አለመፍቀድ፤ በነባሪ `true` ነው
