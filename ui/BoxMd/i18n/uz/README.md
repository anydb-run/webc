# Modal oynada Markdown matnini o'qish

`webc add BoxMd` buyrug'ini ishga tushiring – foydalanish shartlari, yordam hujjatlari va tushuntirish sahifalarini ko'rsatish uchun mo'ljallangan. Qo'ng'irishda Markdown fayl manzilini o'tkazing.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` [Box](https://webc.site/zh/ui/Box) va [Md](https://webc.site/zh/ui/Md) komponentlaridan foydalanadi. Standart holatda sahifa ildiz tuguniga joylashtiriladi, yopilganda eski fokusga qaytariladi, `await BoxMd(url)` natijasida `false` qaytadi. Modal faqat o'qish uchun mo'ljallangan, yopilganda rozilik yozuvi taqdim etilmaydi.

- Komponent hujjat manzilini `GET` so'rovi orqali so'raydi; server muvaffaqiyatli javob berilganda Markdown matni to'g'ridan-to'g'ri qaytariladi. Komponent matnni `Response.text()` orqali o'qiydi; tarmoq xatosi yoki 2xx bo'lmagan javob holida qayta urinish tugmasi ko'rsatiladi.
- Manzildagi `$LANG` joriy tilga almashtiriladi, masalan `/legal/zh/terms.md`. Modal ichida tilni almashtirganda hujjat qayta yuklanadi, eski so'rov bekor qilinadi.
- Hujjatning birinchi qatoridagi birinchi darajali sarlavha mat
- Oyna viewport balandligining 76% dan oshmaydi, asosiy matn aylanma sohasi 68% dan oshmaydi. Qisqa hujjatlar kontentga moslab siqiladi, uzun hujjatlarda [Scroll](https://webc.site/zh/ui/Scroll) virtual skrol paneli orqali aylantiriladi; tortish, sichqoncha g'ildiragi va sensorli boshqaruv qo'llab-quvvatlanadi.
- Oyna ochilganda [Load](https://webc.site/zh/ui/Load) darhol ko'rsatiladi, bir vaqtda hujjat so'raladi va zaruratga qarab renderlash hamda aylanma komponentlari yuklanadi. Yuklash muvaffaqiyatsiz bo'lsa, qayta urinish mumkin. `Esc` ni bosish faqat eng yuqori oynani yopadi. Qo'lda yopish kerak bo'lsa, nomlangan eksport `mdDialog(url, dom?)` dan foydalaniladi; u `[result, close]` qaytaradi. `close()` ni chaqirish orqali oyna yopiladi, `await result` esa oyna tugashini kutadi.
