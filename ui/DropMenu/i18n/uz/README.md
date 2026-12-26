# Ochiladigan amallar menyusi

Uchburchak tugmasi orqali amallarni oching. Menyu brauzerning eng yuqori qatlamida namoyon bo‘ladi va pop-up oynasi yoki aylanadigan ro‘yxat ichida joylashtirish mumkin. Menyu tashqarisiga yoki ro‘yxatga bosilganda avtomatik yopiladi.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Ko‘proq amallar', ['Qayta nomlash', 'Nusxa yaratish'])
```

- `DropMenu` matnli amallar uchun mos. Bir elementdagi tasvir va matn birga markazda joylashadi. Ko‘p elementli menyuda kenglik eng uzun qatordan belgilanadi, matn esa chapga tekislanadi.
- Har bir menyu elementi `[qaytaruvchi funksiya, tasvir uslub sinfi?]` ko‘rinishida. Sinf berilganda, tasvirni `.sinf > .Ico` orqali sozlash mumkin.
- Uchinchi parametr — ishga tushiruvchi tugma uslub sinfi. `DropMenu` standart ravishda `BtnIco` dan foydalanadi.
- Tilni almashtirish uchun `$i18n` qaytaruvchi funksiyasida `init(menyu nomi, menyu elementlari matnlar ro‘yxati)` ni chaqiring. Tugma va menyu bir xil erkinlik nomidan foydalanadi, sichqoncha ustiga olib kelganda izoh pufakchasi ko‘rsatilmaydi.
- Yuqori/pastki strelka tugmalari orqali menyuni oching yoki fokusni siljiting, Enter orqali amalni bajaring, Esc orqali menyuni yopib ishga tushiruvchi tugmaga qayting.
- Komponent va tinglovchilarni olib tashlash uchun `unmount()` ni chaqiring.

## Integratsiya asoslari

Avval har bir element uchun bosish qaytaruvchi funksiyasini taqdim eting, so‘ng `init(trigger, label_li)` orqali tugma va menyu elementlari nomlarini xuddi shu tartibda sozlang. Faqat tilni almashtirishda yorliqlarni qayta sozlash kifoya. Olib tashlashda `unmount()` ni chaqiring.

## Parametrlar va eksportlar

- Standart eksport `DropMenu(dom, item_li, cls = 'BtnIco')` bo‘lib, `[init, unmount]` ni qaytaradi. Har bir element `[pick, iconClass?]` ko‘rinishida, `cls` — ishga tushiruvchi tugma uslub sinfi.
- Nomlangan eksport `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)` bo‘lib, `[init, buttons, unmount]` ni qaytaradi. `panel_cls` panelga qo‘shiladigan sinfdir, `fit(menu, width, height)` suzuvchi qatlam joylashuvini sozlaydi, `nextRow(buttons, index, delta)` ko‘p qatorli to‘rda strelka tugmalari bilan siljishni boshqaradi.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` yaratilgan menyu bandi tugunini qabul qilib, `[init, unmount]` ni qaytaradi. Tanlangandan keyin avval menyu yopiladi, so‘ng `onPick(index)` chaqiriladi, havolaning asl o‘tishi saqlanib qoladi. Tashqi havolali menyudan [LinkMenu](https://webc.site/zh/ui/LinkMenu) to‘g‘ridan-to‘g‘ri foydalanish mumkin.

Tasvir paneli uchun [DropGrid](https://webc.site/zh/ui/DropGrid), tugmalarni avtomatik joylashtirish uchun [DropBar](https://webc.site/zh/ui/DropBar), joriy elementni belgilash kerak bo‘lsa [DropChoice](https://webc.site/zh/ui/DropChoice) dan foydalaning.
