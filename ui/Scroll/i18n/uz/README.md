# Yengil virtual qatlamlangan skroll paneli konteyneri

Tabiiy skroll panelini yashiradi va gorizontal hamda vertikal oqsimlarda suzuvchi sudraladigan slayderlarni chizadi.

## Foydalanish misoli

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametrlar va qaytariladigan qiymatlar

- `dom`：tashqi qatlamdagi balandligi yoki kengligi belgilangan host tugun
- `axis`：aylanish yo‘nalishi, `'v'` (vertikal) yoki `'h'` (gorizontal)
- `cls`：qo‘shimcha uslub sinfi nomi
- Qaytariladi `[inner, sync, unmount]`: mazmun konteyneri, o'lchamni qayta hisoblash funksiyasi va yo'q qilish funksiyasi
