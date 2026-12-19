# Yengil virtual qatlamlangan skroll paneli konteyneri

Tabiiy skroll panelini yashiradi va gorizontal hamda vertikal oqsimlarda suzuvchi sudraladigan slayderlarni chizadi.

## Integratsiya boʻyicha asosiy nuqtalar

Avval host uchun aylantirish mumkin boʻlgan balandlik yoki kenglikni ajrating, soʻng farzand kontentni qaytarilgan `inner` ga ulang. Asinxron qisimlarni kiritish, oʻchirish yoki yashirin holatdan koʻrinadigan holatga oʻtkazgandan soʻng `sync()` ni chaqirib, aylantirish panelini yangilang. Unmount qilishda avval farzand kontentni tozalang, keyin `unmount()` ni chaqiring.

## Foydalanish misoli

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametrlar va qaytariladigan qiymatlar

- `dom`：tashqi qatlamdagi balandligi yoki kengligi belgilangan host tugun
- `axis`：aylanish yo‘nalishi, `'v'` (vertikal) yoki `'h'` (gorizontal)
- `cls` — qoʻshimcha uslub klassi. Tushirma roʻyxati kabi balandligi oʻzgaruvchi vertikal roʻyxatlar uchun `Scroll(container, 'v', 'Fit')` dan foydalaning; aylantirish komponentining ildiz tugunida `.Scroll.V.Fit` orqali `max-height` oʻrnating. Kontent kam boʻlsa, balandlik kontentga mos ravishda qisqaradi; chegara oshilsa, aylantirish paneli uchun avtomatik joy ajratiladi.
- Qaytariladi `[inner, sync, unmount]`: mazmun konteyneri, o'lchamni qayta hisoblash funksiyasi va yo'q qilish funksiyasi
- Aylantirishni kuzatish, joylashuvni aniqlash yoki qayta oʻrnatish zarur boʻlsa, nomlangan eksport `scrollView(inner)` orqali haqiqiy aylantirish tugunini oling.
