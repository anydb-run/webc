# Halqa teskari hisob

Qora doirachek vaqt o'tishi bilan qisqarib boradi, uning markazida qolgan soniyalar ko'rsatiladi. Uni tugma matni yonida yoki mustaqil ravishda ishlatish mumkin.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` ishga tushirish funksiyasi va uni bekor qilish funksiyasini qaytaradi. Ishga tushirilganda darhol callback bajariladi, keyin har soniyada yangilanadi; tugaganda `0` qiymati bilan callback bajarilib, doirachek yashiriladi.
- `init(seconds, end?)` umumiy soniya soni va ixtiyoriy tugash vaqti tamgasini (millisoniyada) qabul qiladi. Tugash vaqti ko'rsatilmaganda, hisob hozirgi paytdan boshlanadi. Mavjud teskari hisobni davom ettirish uchun avvalgi umumiy soniya soni va tugash vaqti yuboriladi, bunda doirachek joriy progressini saqlab qoladi.
- `init` ni qayta chaqirish oldingi hisobni almashtiradi. `init(0)` hisobni darhol tugatadi, `unmount()` esa taymerni tozalab, doirachekni olib tashlaydi.
