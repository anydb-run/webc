# Pastga siljitganda yashirish, yuqoriga siljitganda ko'rsatish

Siljish konteynerining yo'nalishini kuzatib, debouns va chegara qiymati asosida navigatsiya paneli yoki suzuvchi asboblar panelining yashirish va ko'rsatish holatini faollashtiradi.

## Integratsiya asoslari

Zoruriy parametrlar — skroll konteyneri va `onChange(hidden, floated)`. `offset` suvuvchi holatga o‘tish boshlanish nuqtasini, `delta` ko‘rinish holati o‘zgarishi uchun qancha o‘girish kerakligini belgilaydi. Qayta chaqiruv faqat holat o‘zgarganda ishga tushadi; sahifadan chiqilganda qaytarilgan bekor qilish funksiyasi chaqiriladi.

## Ishlatish misoli

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Parametrlar va qaytariladigan qiymatlar

- `scroll_view`: siljishni kuzatiladigan konteyner elementi
- `onChange(hide)`: holat o'zgargandagi callback; pastga siljitganda yashirish uchun `true`, yuqoriga siljitganda ko'rsatish uchun `false` o'tkaziladi
- `offset = 48`: yuqori qismdagi xavfsizlik chegarasi; siljish masofasi bu qiymatdan oshmasa, element doimo ko'rsatiladi
- `delta = 6`: debouns qadami chegarasi; kichik tebranishlarni filtrlab, tez-tez miltillashning oldini oladi
- Siljish kuzatuvini uzish uchun `unmount()` tozalash funksiyasini qaytaradi
