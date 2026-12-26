# Och rangli kod namoyish konteyneri va bir bosishda nusxalash

Och rangli mayda gradial shisha teksturali kod bloklari va bir qatorli buyruq doʻzalari, ichida `Copy` ikonkasi bilan nusxalash tugmasi mavjud.

## Ulashish bo‘yicha asosiy nuqtalar

Faqat bitta matn kesimini ko‘rsatishda `Code(dom, text)` dan foydalaning. Til belgisi va qator ichidagi rejimni tashlab ketish mumkin. Buyruq o‘zgarganda to‘g‘ridan-to‘g‘ri `setText(next)` ni chaqiring; nusxalash tugmasi yangilangan mazmunning o‘zini o‘qiydi. Kod blokini olib tashlashda `unmount()` ni chaqirib, nusxalash interaktivligini ham birga tozalang.

## Ishlatish misoli

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parametrlar va qaytariladigan qiymatlar

- `dom`: montaj uchun mezon tugun
- `text`：Dastlabki kod satiri, keyinchalik `setText(text)` orqali joyida yangilanadi
- `lang`: ixtiyoriy til belgisi
- `inline`: bir qatorli ixcham buyruq rejimini yoqish yoki oʻchirish, standart `false`
- Qaytariladigan qiymat `[setText, unmount]`: kontent yangilash funksiyasi va demontaj tozalash funksiyasi
- Mavjud kod tuguni bo‘lganda, konteynerga nusxalash tugmasini qo‘shish uchun `codeCopy(root, code)` nomli eksportdan foydalaning. Qaytarilgan tozalash funksiyasini chaqirish tugmani olib tashlaydi, asl kod esa saqlanib qoladi.
