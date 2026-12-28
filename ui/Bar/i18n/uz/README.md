# Kechiktirib ko'rsatiladigan yuqori tomondagi yangilash progress-bar'i (yagona instans idempotenti va konkurrent hisobni qo'llab-quvvatlaydi)

Ekran yuqori qismida kechiktirib ko'rsatiladigan yuklanish progress-bar'ini namoyish etadi; standart kechikish 200 millisekund bo'lib, tez so'rovlarda yuz beradigan miltillashning oldini oladi. Bir nechta konkurrent chaqiruv avtomatik ravishda bitta progress-bar'da birlashtiriladi.

## Ulanish asoslari

Bitta asinxron vazifani bevosita `barRun(fn)` ga topshirish mumkin, bajarish tugaganda yoki xato yuz berganda taymer to‘xtaydi. Qo‘lda ulashda har bir `barStart()` chaqirishida o‘z `done` holatini saqlab olish kerak. Masalan, `() => barStart()` ni [yo‘nalish](https://webc.site/zh/ui/router) modulining `setOnStart` ga topshirsangiz, yo‘nalish ushbu navigatsiya tugaganda uni chaqiradi.

## Ishlatish misoli

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Parametrlar va eksportlar

- `barStart(delay_ms = 200, host = null)`: Yuklanish hisobini bir marta boshlaydi va idempotent `done()` tugatish funksiyasini qaytaradi; `done()` funksiyasini takroran chaqirish xavfsizdir
- `barRun(fn, delay_ms = 200, host = null)`: Asinxron vazifani o'rab, progress-bar'ni avtomatik ishga tushiradi va to'xtatadi, shuningdek vazifa natijasini qaytaradi
- `barDone(host)`: Belgilangan hostdagi progress-bar'ni majburiy tugatadi va tozalaydi
- `delay_ms`: Progress-bar' ko'rsatilishi kechiktiriladigan millisekundlar soni; `0` darhol ko'rsatilishini anglatadi
- `host`: Progress-bar' ulanadigan konteyner tuguni; standart qiymat — `document.body`
- Standart eksport `barStart` bilan bir xil
