# Yengil shishasimon suzuvchi pufakcha bildirishnoma komponenti

Faollashtiruvchi element atrofiga yuqori, past, chap va o‘ng tomonlarga yo‘nalgan to‘rtta suzuvchi bildirishnoma pufakchasini joylashtiradi; sichqoncha ustiga kelganda, fokuslanganda yoki boshqariladigan faollashtirilganda silliq ko‘rinadi.

## Foydalanish misoli

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Parametrlar va qaytariladigan qiymatlar

- `dom`: joylashtirish uchun asosiy tugun
- `triggerRender(trig)`: faollashtirish hududi kontentini joylashtiradi va tozalash funksiyasini qaytarishi mumkin
- `popRender(tip)`: pufakcha kontentini joylashtiradi va tozalash funksiyasini qaytarishi mumkin
- `pos`: chiqish yo‘nalishi, `'top'`, `'bottom'`, `'left'`, `'right'` qiymatlarini qo‘llab-quvvatlaydi, standart qiymati — `'top'`
- `cls`: ildiz tugunga qo‘shiladigan qo‘shimcha sinf nomi
- `[setOpen, unmount]` ni qaytaradi: `setOpen(open, extra_cls)` boshqariladigan yoqish-o‘chirish va qo‘shimcha holat sinflari (masalan, `'Done'`) uchun, `unmount()` esa o‘rnatishdan chiqarish va tozalash uchun ishlatiladi
