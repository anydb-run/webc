# Minimalistik native Web DOM primitivlari kutubxonasi

Uchinchi tomon bogʻliqliklarisiz brauzerning native DOM operatsiyalari, hodisalarni bogʻlash va idempotent tozalash vositalari toʻplami boʻlib, qoʻlda yozilgan shablon kodlarini almashtiradi va boshsiz DOM testlariga mos keladi.

## Ulashish asoslari

Dugma yaratilgandan so‘ng, har bir voqea uchun bog‘lanishni uzish funksiyasini `$on` yordamida saqlang. Ularni `$un(un_li, onDone)` orqali bitta olib tashlash funksiyasiga birlashtiring; u bajarilganda funksiyalar teskari tartibda ishga tushiriladi, so‘ng `onDone` chaqiriladi. Mahalliy ko‘rinishni almashtirish kerak bo‘lsa, `$unClear(un_li)` faqat joriy ro‘yxatni tozalaydi, shundan keyin ham elementlarni yig‘ishni davom ettirish mumkin.

## Foydalanish misoli

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Tasdiqlash')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Eksport interfeysi

- Tugun yaratish: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (`type="button"` avtomatik oʻrnatiladi), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Dugmalarni o‘qish va yozish: `$txt(el, text)`、`$cls(el, cls)`、`$toggle(el, cls, on)`、`$attr(el, key, val)`、`$get(el, key)`、`$has(el, cls)`、`$one(root, cls)`、`$find(root, cls)`、`$style(el, obj)`
- Daraxtsimon amallar: `$add(parent, ...children)`、`$ins(parent, child, ref)`、`$rm(el)`、`$clear(el)`、`$root()`
- Hodisalar va tozalash: `$on(el, evt, fn, opt)` (`tap -> click` xaritalash va passiv scroll tinglashni qoʻllab-quvvatlaydi), `$hub(target, evt, fn)` (`WeakMap + Set` asosida maqsad hodisasi boʻyicha yagona native tinglovchini umumiy ishlatadi va nolga tushganda avtomatik ravishda bogʻlanishdan chiqaradi), `$esc(fn)`, `un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` takroran chaqirish mumkin bo‘lgan olib tashlash funksiyasini qaytaradi. Birinchi marta olib tashlashda avval tozalash funksiyalari teskari tartibda bajariladi, keyin ildiz dugma olib tashlanadi.
- `$trimChildren(el, count)` dastlabki `count` ta farzand elementni saqlab qoladi, ortiqcha oxirgi elementlarni olib tashlaydi. Ro‘yxat yangilangandan keyin mavjud dugmalardan qayta foydalanish mumkin.
- `$onEsc(el, close, enabled?)` Esc tugmasi qo‘yib yuborilganda voqeaning yoyilishini to‘xtatadi va `close()` funksiyasini chaqiradi; matn kiritish vositasi matn yozayotgan paytda e’tiborsiz qoldiradi. Agar tekshiruv funksiyasi o‘tkazilsa, amall faqat `enabled()` haqiqiy bo‘lganda bajariladi, aks holda tashqi qatlam javob berishda davom etadi. Bog‘lanishni uzish funksiyasini qaytaradi.
- `dom/resize.js` dan `resizeBind` ni standart ravishda import qiling. `resizeBind(resize, ...el_li)` bitta `ResizeObserver` yordamida bir nechta dugmani kuzatadi va kuzatuvni uzish funksiyasini qaytaradi.
- `dom/resize.js` dan `watchLayout` nomlangan import qilinadi. `watchLayout(onChange, ...el_li)` element oʻlcham oʻzgarishlari va `document.fonts` yuklash tugash hodisalarini bir vaqtda kuzatadi, idempotent tozalash funksiyanini qaytaradi.
- `dom/detach.js` dan `onDetach` va `onLeave` nomli import qilinadi. `onDetach(el, onRemove)` — umumiy halqacha yuklanadigan `MutationObserver` orqali ulangan tugun hujjatdan ajralganda bir marta qayta chaqiradi; `onLeave(el, onRemove)` — tugun olib tashlanishini BFCache'ga kirmaydigan sahifa `pagehide` hodisasi bilan birlashtirib, faqat bir marta ishga tushishini taʼminlaydi.

## Siljish, kutish va qatlamli yopish

- `dom/point.js` dan `pointOn` ni standart import qilish. `pointOn(document, fn)` butun sahifada ko'rsatkich harakatlariga obuna bo'ladi. `document` o'rnida element uzatilsa, faqat shu element va uning farzand tug'anlaridagi harakatlarni qabul qiladi. Butun sahifa bitta kirish manbasidan foydalanadi. Asl ko'rsatkich yangilanishlari qo'llab-quvvatlansa, kuzatish faqat bitta marta o'rnatiladi; boshqa muhitlarda umumiy qatlam sichqoncha va tegish kiritishlarni birlashtirib o'zgartiradi. Qaytarilgan funksiya obunani bekor qiladi; oxirgi obunachi chiqqanda kuzatish olib tashlanadi.
- `$lang(el)` o'z yoki eng yaqin avlodining til belgisini o'qiydi. Til belgisi ko'rsatilmagan yoki bo'sh bo'lsa `undefined` qaytaradi, so'z ajratuvchiga uzatish uchun mos.
- `$pointX(rect, event, width = 1)` va `$pointY(rect, event, height = 1)` oldinidan o'lchangan to'rtburchakdan to'g'ridan-to'g'ri foydalanadi, faqat gorizontal yoki vertikal koordinatani qaytaradi va layout'ni qayta o'qimaydi.
- `$point(el, event, width = 1, height = 1)` ko‘rsatkich koordinatalarini element ichidagi `[x, y]` qiymatlariga aylantiradi. Standart ravishda nisbiy koordinatalar qaytariladi; rasmning asl kenglik va balandligi o‘tkazilsa, rasm koordinatalari olinadi. Sudur paytida uzluksiz hisoblashni ta’minlash uchun kasrli qismlar va me’yordan tashqari qiymatlar saqlanib qoladi.
- `$motionReduce()` tizimdagi «harakatli effektlarni kamaytirish» afzalligi bo‘yicha media-sora obyekti qaytaradi. Joriy sozlamani olish uchun `.matches` ni o‘qing, o‘zgarishlarga javob berish uchun `change` voqeasini kuzating. Muhitda `matchMedia` mavjud bo‘lmasa, `undefined` qaytariladi.
- `$reveal(view, item, block = 'nearest')` faqat belgilangan vertikal konteynerni siljitib, joriy variantni ko‘rinadigan hududga keltiradi. `'center'` qiymati o‘tkazilsa, variant markazga joylashtiriladi. Menyu, qidiruv natijalari va tushirma ro‘yxatlar uchun mos keladi.
- `$busy(el, active)` `aria-busy` atributini belgilaydi yoki olib tashlaydi. `$loadBox(host, target?)` host ichiga [Load](https://webc.site/zh/ui/Load) kutish animatsiyasini qo‘shadi va joy egallagich dugmani qaytaradi. Standart ravishda joy egallagich dugma band holatda belgilanadi; `target` o‘tkazilsa, shu konteyner band holatda belgilanadi. Yuklash tugagach, joy egallagich dugma olib tashlanadi va tashqi konteyner holati `$busy(target, false)` yordamida tozalanadi.
- `$loadWait(task, signal)` pop-up modulini kutayotganda suzuvchi `Load` animatsiyasini ko‘rsatadi va asl vazifaning natijasini qaytaradi. Ishlatishdan oldin `../Load/_.js` ni import qiling. Vazifa tugaganda yoki bekor qilish signali kelganda animatsiya olib tashlanadi. Dinamik import baribir yakunlanadi, shu sababli joylashtirishdan oldin `signal.aborted` ni tekshirish kerak.
- `dom/layer.js` dan `layerBind` ni standart ravishda import qiling. Qavat ochilganda `layerBind(mask, close)` chaqiriladi, yopilganda yoki olib tashlanganda esa qaytarilgan tozalash funksiyasi bajariladi. [Box](https://webc.site/zh/ui/Box) va [Side](https://webc.site/zh/ui/Side) yopilish tartibidan birgalikda foydalanadi; Esc har safar faqat oxirgi ochilgan qavatni qayta ishlaydi. `close` o‘tkazilmasa, ushbu qavat qulflanadi va pastdagi qavatning tasodifan yopilishiga yo‘l qo‘yilmaydi.
