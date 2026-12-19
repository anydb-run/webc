# የተስማሚ የአዶ አዶዎች አሞሌ

ገጻ `webc add DropBar`ን ያስፈጽሙ። የአዶዎች አሞሌው በቅደም ተከተል አንድ ረድፍ ክብ አዶዎችን ያሳያል። ቦታ ሲጎድል፣ በመጨረሻው ቦታ ሦስት ማዕዘናዊ አዶ ይታያል፤ በመጫን [DropGrid](https://webc.site/zh/ui/DropGrid) ይከፈታል። መያዣው ሲሰፋ፣ ተጨማሪ አዶዎች ወደ ረድፉ ይመለሳሉ።

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('ተጨማሪ የመግቢያ ዘዴዎች', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` መያዣን፣ `[ኮልባክ፣ የአዶ ክላስ ስም]` ዝርዝርን እና ምርጫዊ የአዶዎች አሞሌ ስታይል ክላስ ይቀበላል። እንደ `.Google > .Ico` የአዶ ስታይሎች በረድፉ ውስጥም ሆነ በፓነሉ ላይ ይተገበራሉ።
- `init(title, label_li, aria_li?)` የመክፈቻ አዶን የስክሪን ረዳት ስምን፣ የፓነል ጽሑፍን እና ምርጫዊ የረድፍ ውስጥ አዶዎችን የስክሪን ረዳት ጽሑፍ ያዘጋጃል። ሦስተኛው መለኪያ ሲዘለል፣ የፓነል ጽሑፍ እንደገና ይጠቀማል።
- `unmount()` የመጠን ቁጥጥርን ይቋረጣል፣ የሚነሳውን ሽፋን ይዘጋል እና አዶዎቹን ያስወግዳል።
