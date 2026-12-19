# Respuktiv hujjat va sahifa moslashgan maket asosi

Faqat uslubga asoslangan respuktiv panjara tizimi, `Lg` maket tokenlaridan foydalanib `.PageW` maksimal kenglikka moslashgan tashqi doira, uch ustunli hujjat (`.DocGrid`) va ikki ustunli namoyish (`.Col2`) joylashish me'yorlarini taqdim etadi.

## Integratsiya bo‘yicha asosiy jihatlar

Bet kirish nuqtasida uslubni import qiling va mavjud tugunlarni chap panel, asosiy matn, mazmun tartibida joylashtiring. Mazmun bo‘lmasa konteynerga `NoToc`, chap panel bo‘lmasa `NoSide` qo‘shing. Breakpoint almashtirishni CSS boshqaradi, betda oynaning o‘lchamini kuzatuvchi ro‘yxatdan o‘tkazish talab qilinmaydi.

## Ishlatish misollari

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Uslub sinflari haqida izoh

- `.PageW`：`--w-max` (standart bo‘yicha `1360px`) va `--pad-x` qiymatlaridan qayta foydalanadi hamda `.Nav` bilan chap-o‘ng tomonlarda piksel darajasida mos ravishda tekislanadi (yon panel va boshqa elementlar uchun endi manfiy tashqi masofa orqali kompensatsiya qilish shart emas)
- `.DocGrid` asosiy matnga ikki yon panel o‘rtasidagi qolgan kenglikni beradi. Yon panel maksimal kengligi `236px`, mazmun maksimal kengligi `216px` bo‘lib, ular mos ravishda konteyner kengligining `34%` va `24%`idan oshmasligi kerak. Ekran kengligi `1100px`dan oshmasa o‘ng tomondagi `.Toc` yashiriladi, `760px`dan oshmasa bir ustunli rejimga o‘tkaziladi.
- `.DocGrid.NoSide`: chap tomonda navigatsiya bo'lmaganda ikki ustunli layout
- `.DocGrid.NoToc`: o'ng tomonda TOC bo'lmasa, o'ng ustun bo'shatiladi va asosiy matn qismi qolgan kenglikdan foydalanish mumkin (`.WideSide`, `.NoSide` bilan birgalikda qo'llash qo'llab-quvvatlanadi)
- `.DocGrid.WideSide` yon panelning maksimal kengligini `252px`gacha oshiradi, vaqt chizig‘i kartalari uchun mos keladi. Ekran kengligi `1180px`dan oshmasa mazmun yashiriladi, `860px`dan oshmasa bir ustunli rejimga o‘tkaziladi.
- `.Col2` Flex yordamida ikkita `.Col` qismiy ustuniga teng kenglik beradi. Ekran kengligi `900px`dan oshmasa, ikki ustun vertikal joylashadi.
