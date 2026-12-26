# Yillar bo'yicha guruhlangan sana kartalari vaqt chizig'i navigatsiyasi

Blog maqolalari ro'yxati va versiya jurnallari uchun yillarga bo'lingan sana kartalari ro'yxati; desktopda qo'shilib turadigan yon panel ko'rinishi, tor ekranda (`<= 860px`) sahifa kengligidagi oddiy ro'yxatga aylanadi, CSR renderlangan va SSG statik gidratsiyani qo'llab-quvvatlaydi.

## Ulashish asoslari

Vaqt jadvali ma’lumot manbai sifatida guruhlar ro‘yxatidan foydalanadi. `onPick(href, name)` o‘tkazilgach, o‘tishni ilova qayta ishlaydi. `init(title, group_li)` sarlavha, yillar guruhlari va umumiy sonni sinxron ravishda yangilaydi. `setActive(indexOrHref)` faol elementni alohida yangilaydi. Statik sahifa faqat `timelineHydrate(root)` ni chaqirib, belgilar filtrini nazoratga olishi mumkin.

## Ishlatish misoli

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blog', [
  ['2026', [['Muharrik chiqarilishi', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Statik DOM uchun bosqichma-bosqich gidratsiya (mount qilingan teglar tushirma filtri)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametrlar va eksportlar

- `Timeline(dom, onPick = null, extraRender = null)` funksiyasi `[init, setActive, unmount]` ni qaytaradi.
- `init(title, group_li)` sarlavha, guruhlar va sonni yangilaydi. Har bir guruh `[yil, maqolalar ro‘yxati]` ko‘rinishida, har bir maqola esa `[sarlavha, sana, havola, tanlangan holati, ISO sanasi]` ko‘rinishida beriladi. Havola standart bo‘yicha bo‘sh satr, tanlangan holati standart bo‘yicha false; ISO sanasi ko‘rsatilmaganda ko‘rsatiladigan sana matni ishlatiladi.
- `setActive(indexOrHref)` nol dan boshlanadigan indeks yoki havola manzili asosida faol elementni yangilaydi. `onPick(href, name)` o‘tkazilgan taqdirda, kartachani bosish tabiiy o‘tishni to‘xtatib, callback’ni chaqiradi; callback qaytgach, navigatsiya haqida ilova qaror qiladi.
- `extraRender(act)` dastlabki ulashda boshqaruv hududi tugunini qabul qiladi; unga tugmalar yoki komponentlar qo‘shib, tozalash funksiyasini qaytarish mumkin.
- Nomlangan eksport `timelineHydrate(root)`: SSR orqali bevosita chiqarilgan `.TagFilter` ochilma menyusini `ui/TagFilter` ga gidratatsiya qiladi; kartachaning `data-tag` atributiga ko‘ra mos kelmaydigan kartachalar va bo‘sh yillarni yashiradi hamda bekor qilish funksiyasini qaytaradi.
