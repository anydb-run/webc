# Pug izomorfik kompilyatsiyasi va incremental DOM yangilanishlari

Pug shablonlarini server tomonidagi HTML renderlash funksiyasi va brauzer tomonidagi mayda granullilikdagi DOM yangilanish moduli sifatida kompilyatsiya qiling. Brauzer mahsulotiga Pug parsatori kiritilmaydi, u faqat yengil ish vaqtidagi xizmatlarga tayanadi.

## Foydalanish

Namuna [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js) faylidan olingan:

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Bitta Pug shabloni bir vaqtning o‘zida server tomonidagi HTML va brauzer uchun incremental yangilanish modulini hosil qiladi
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['komponent', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## Interfeyslar

### ssrCompile

`@webc.site/pugc/ssr.js` dan `ssrCompile` va `ssrCompileFile` funksiyalarini import qiling.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` Pug manba kodini kompilyatsiya qilib, `(...args) => html` renderlash funksiyasini qaytaradi. `filename` nisbiy `include`larni tahlil qilish uchun ishlatiladi, `basedir` — kiritilgan fayllar bazaviy katalogi, `param_li` esa renderlash funksiyasining parametrlari nomlarini belgilaydi.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` shablon faylini bevosita o‘qib kompilyatsiya qiladi; `basedir` bo‘sh bo‘lsa, shablon joylashgan katalogdan foydalaniladi.
- Standart parametrlar — `['p', 's', 'c', 'h']`. Shablonda `- const [...] = p` orqali sahifa ma’lumotlarini olish mumkin. Dinamik matnlar va atributlar avtomatik ravishda ekranlanadi, `!=` esa xom HTMLni chiqaradi. Teglar, atributlar, shartlar, `each` va `include` qo‘llab-quvvatlanadi.
- Hosil qilingan funksiya faqat ish vaqtida yordamchi funksiyalarga bog‘lanadi, Pug modulini yuklamaydi. Shablonni tahlil qilish muvaffaqiyatsiz bo‘lsa, `ERR_PUGC_PARSE` tashlanadi; hozircha qo‘llab-quvvatlanmaydigan tugun turi uchun `ERR_PUGC_UNSUPPORTED` tashlanadi.

### domCompile

Standart kirish nuqtasi `@webc.site/pugc` dan `domCompile` va `domCompileFile` funksiyalarini import qiling.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` mustaqil ESM moduli matnini hosil qiladi. `filename` va `basedir` `include`larni tahlil qilish uchun ishlatiladi, `rt_spec` ish vaqtida yordamchi modulning tavsifini, `param_sig` esa modulning standart eksport funksiyasi parametrlari imzosini belgilaydi.
- Modul standart ravishda `(p, s, c, h) => [frag, node_li, patch, unmount]` funksiyasini eksport qiladi. `frag` — sahifaga bevosita joylashtirish mumkin bo‘lgan dokument fragmenti, `node_li` — statik skelet tugunlar ro‘yxati, `patch(...args)` matn, atributlar, shartlar va ro‘yxatlarni joyida yangilaydi, `unmount()` esa farzand tugunlarni tozalaydi.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` shablon faylini o‘qib kompilyatsiya qiladi; `basedir` bo‘sh bo‘lsa, shablon joylashgan katalogdan foydalaniladi.
- Ro‘yxatlar kompilyatsiyadan keyin tugunlarni kalit asosida qayta ishlatadi; virtual DOM mavjud emas, ish vaqtida faqat yordamchi funksiyalar import qilinadi.

### pugAstParse va pugFileParse

`@webc.site/pugc/parse.js` dan `pugAstParse` va `pugFileParse` funksiyalarini import qiling.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` manba kod matnini tahlil qiladi va `pug-load` orqali `include`larni kengaytiradi; tekislangan Pug ASTni qaytaradi. Tahlil muvaffaqiyatsiz bo‘lsa, `[ERR_PUGC_PARSE, filename, message]` tashlanadi.
- `pugFileParse(file_path, basedir = '')` shablon faylini o‘qib tahlil qiladi; `basedir` bo‘sh bo‘lsa, `pug-load` shablon joylashgan katalogdan foydalanadi.

### Atributlar va shartlar uchun yordamchi funksiyalar

`@webc.site/pugc/attr.js` dan quyidagilarni import qiling:

- `htmlEsc(val)` — HTML matni va atribut qiymatlarini ekranlaydi.
- `attrHtml(name, val)` — bitta HTML atribut fragmentini hosil qiladi. `null`, `undefined` va `false` bo‘sh satrni qaytaradi, `true` faqat atribut nomini chiqaradi, boshqa qiymatlar esa ekranlangan holda ikki qo‘shni ichiga yoziladi.
- `attrParts(attr_li = [], strip_key = false)` — `{ name, val }` atributlar ro‘yxatini statik fragmentlar va dinamik ifodalarga ajratib, `[parts, dynamic_class_li]`ni qaytaradi; atributlar tartibi saqlanib qoladi. `strip_key` bo‘lsa, `key` atributi tashlab yuboriladi.

`@webc.site/pugc/analyze.js` dan `condChain(node)` funksiyasini import qiling: u ichma-ich joylashgan Pug shart tugunlarini `[[test, block], ...]` ko‘rinishida kengaytiradi; oxirgi `else` tarmog‘i uchun sinov ifodasi sifatida bo‘sh satr ishlatiladi.

### Ish vaqti yordamchi funksiyalari va doimiy qiymatlar

- `@webc.site/pugc/rt.js` kompilyatsiya mahsulotlari ishlatadigan `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` va `$rmBlock` funksiyalarini ta’minlaydi.
- `$tpl(html)` fragmentni klonlash funksiyasini qaytaradi; uni chaqirish `[frag, node_li]`ni beradi. `$f(node)` va `$n(node)` mos ravishda birinchi farzand tugunni va keyingi birodar tugunni o‘qiydi. `$t(node, val)` matinni yangilaydi, `$a(el, key, val)` atributni yangilaydi, `$cls(...parts)` sinf nomlarini birlashtiradi, `$c(el, val)` `className`ni belgilaydi, `$h(el, html)` esa ishonchli HTMLni o‘rnatadi.
- `$if(anchor, branch_li)` `[update, unmount]` ni qaytaradi, `update(index, arg_li)` asl joyda almashtirib shartli tarmoqlardan qayta foydalanadi, `branch_li` ning har bir elementi renderlangan instansni qaytaradigan funksiyadir. `$each(anchor, itemMake, keyFn)` `[update, unmount]` ni qaytaradi, `update(list, outer_li)` kalit asosida ro'yxat elementlaridan qayta foydalanadi, `keyFn(item, index)` tashlab qo'yilganda indeks ishlatiladi. `$rmBlock(node_li, un_li)` tozalash funksiyalarini ketma-ket bajarib, tugunlar ro'yxatini olib tashlaydi。
- `@webc.site/pugc/const.js` fayli `ERR_PUGC_UNSUPPORTED`（50）、`ERR_PUGC_PARSE`（51）、`DEFAULT_RT_SPEC` va `VOID_TAG_SET` ni eksport qiladi。
- Kompilyatsiya instruktsiyalari `OP_TEXT`（1）、`OP_ATTR`（2）、`OP_CLS`（3）、`OP_RAW`（4）、`OP_IF`（5）va `OP_EACH`（6） `analyze.js` va `dom.js` o'rtasida oraliq ifodani uzatish uchun ishlatiladi。
