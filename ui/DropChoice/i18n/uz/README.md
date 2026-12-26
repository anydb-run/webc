# O‘qlar bilan yagona tanlovli pastga ochiladigan menyü

`webc add DropChoice` buyrug‘ini ishga tushiring. Doimiy sarlavha yonida bir rejimdan boshqasiga o‘tish uchun mos keladi. Joriy element ko‘k rangli matn va chap tomondagi SVG o‘qi bilan ko‘rsatiladi; menyü qayta ochilganda fokus joriy elementga o‘tadi.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Telefon orqali kirish', ['Parol bilan kirish', 'SMS orqali kirish'], 0)
```

- `DropChoice(dom, pick_li, cls?)` tanlovlar uchun callback-funksiyalarni ketma-ketlikda qabul qiladi; tugma uchun standart uslub `BtnIco` hisoblanadi.
- `init(title, label_li, index?)` ekrani o‘quvchi uchun nomni, tanlovlar matnini va nol dan boshlanadigan tanlangan indeksni sozlaydi. Dastlabki ishga tushirishda birinchi element avtomatik tanlanadi. Til almashtirilganda indeksni ko‘rsatmaslik tanlovni saqlab qoladi.
- Tanlangach, menyü yopiladi va tegishli callback-funksiya ishga tushiriladi. Yuqori va pastki o‘qlar fokusni siljitadi, Esc esa tanlovdan voz kechadi. `unmount()` tugmani, panelni va tinglovchilarni olib tashlaydi.
- Bir martalik amallar uchun [DropMenu](https://webc.site/zh/ui/DropMenu), ikonkalar to‘ri uchun esa [DropGrid](https://webc.site/zh/ui/DropGrid) dan foydalaning.
