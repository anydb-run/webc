# ሚኒማል ኔቲቭ የዌብ DOM ፕሪሚቲቭ ላይብራሪ

ከሶስተኛ ወገን ጥገኝነት ነፃ የሆነ፣ የአሳሽ ኔቲቭ DOM ስራዎችን፣ የኢቨንት ማሰሪያን እና ኢዲምፖተንት ጽዳትን የሚያካትት የመሳሪያዎች ስብስብ ሲሆን፣ በእጅ የተጻፈን ቦይለርፕሌት ኮድ ይተካል እንዲሁም ከሄድለስ DOM ሙከራ ጋር ተኳሃኝ ነው።

## የአጠቃቀም ምሳሌ

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'እሺ')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## የማውጫ ኢንተርፌስ

- ኖድ መፍጠር፦ `$new(tag, cls)`፣ `$div(cls)`፣ `$b(cls)`፣ `$btn(cls)`（`type="button"` በራስሰር ያዘጋጃል）፣ `$span(cls)`፣ `$a(cls)`፣ `$img(cls)`፣ `$scroll(cls)`
- ኖድ ማንበብና መጻፍ፦ `$txt(el, text)`፣ `$cls(el, cls)`፣ `$toggle(el, cls, on)`፣ `$attr(el, key, val)`፣ `$get(el, key)`፣ `$has(el, cls)`፣ `$find(root, cls)`፣ `$style(el, obj)`
- የዛፍ ሥራዎች፦ `$add(parent, ...children)`፣ `$ins(parent, child, ref)`፣ `$rm(parent, child)`፣ `$clear(el)`፣ `$root()`
- ኢቨንቶችና ማጽዳት፦ `$on(el, evt, fn, opt)`（የ `tap -> click` ማመሳከሪያንና ተገብሮ የስክሮል ማዳመጫን ይደግፋል）፣ `$hub(target, evt, fn)`（በ `WeakMap + Set` ላይ የተመሠረተ፤ እንደ ዒላማ ኢቨንት አንድ የተፈጥሮ ማዳመጫ ያጋራል፤ ወደ ዜሮ ሲደርስ በራስሰር ይለያል）፣ `$esc(fn)`፣ `un = $un(un_li, onDone)`
