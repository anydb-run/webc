# ግልጽ የሚንሳፈፍ የላይኛው ክፍል የኔቪጌሽን ባር

ግልጽ የጎን ድንበር የሌለው በሁለቱም በኩል መግቢያ ያለው የማውጫ አሞሌ፣ `Lg` የአቀማመጥ ቶከን `--w-max` እና `--pad-x` ን የሚያጋራ እና ከታች ካለው ይዘት ጋር በግራና በቀኝ የሚስማማ፣ ከሚሸብለል ዕቃ ጋር ወደታች ሲንሸራተት በራስ-ሰር የሚሰበሰብ፣ ወደላይ ሲንሸራተት የሚንሳፈፍ፣ እና በ `rx.hook(true)` ላይ የተመሠረተውን `[onNav, navEmit]` ወደ ውጭ የሚልክ ሙሉውን ገጽ ከ `--nav-top` ያሉ የውጭ ሁኔታዎች ጋር ለማገናኘት።

## የማገናኛ ዋና ነጥቦች

`dom` ለመሪው ለማስቀመጥ ይጠቅማል፣ `scroll_view` ግን ስክሮል በእውነት የሚፈጸምበት ኮንቴነር ነው። የግራና የቀኝ ይዘቶችን ለሚመለሱት ሁለት ኖዶች በተናጠል ያያዙ። አማራጭ `onState(hidden, floated)` የመታየት/መደበቅ እና የመንሳፈፍ ሁኔታዎችን ይቀበላል። ገጹ ሲተነገድ የሕፃን ክፍሎችን፣ የውጭ ምዝገባዎችን እና መሪውን በተናጠል ያጽዳል።

## የአጠቃቀም ምሳሌ

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## ግቤቶች እና ወደ ውጭ መላክ

- ቅርጫት ምውጫ `Nav(dom, scroll_view, onState)`፡ የግራና የቀኝ መቀመጫዎችን እና የማሰሳት መታየት/ማይታየት ተከታተይ ማስቀመጥ፣ `[left, right, unmount]`ን ማመለስ
- የተሰም ምውጫ `navBind(root, scroll_view, onState)`፣ `onNav(fn)`፣ `navEmit(hide, floated)`፡ ያሉ መሸጋገፊያ ነጥቦችን ማገናኘት እና የመታየት/የማይታየት ሁኔታ መግለጫ መጋገሥ
