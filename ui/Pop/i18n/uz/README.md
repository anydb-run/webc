# Yengil shishasimon suzuvchi pufakcha bildirishnoma komponenti

Izoh puchagi turtki elementining yuqorida, pastda, chapda yoki o'ngda joylashtirilishi mumkin. Sichqoncha kursori ustiga kelganda yoki klaviatura orqali fokuslanganda ko'rsatiladi; sichqoncha bilan bostirib kursorni olganingizda yashiriladi. Puchakni ko'rinib turishini saqlash yoki mazmun bilan o'zaro ta'sirlash kerak bo'lsa, `setOpen(true)` ni chaqiring, ish tugagach `setOpen(false)` orqali mahkamlashni bekor qiling.

## Integrasiya asosiy nuqtalari

Ikkita renderlash funksiyasi kerak: biri turtki sohasini, ikkinchisi izoh puchagi mazmunini yaratadi. Ikkalasi ham tozalash funksiyasini qaytarishi mumkin. Qo'lda boshqaruvda `setOpen(true, cls)` orqali ochib, holat uslubini qo'shing; `setOpen(false)` orqali yoping, `unmount()` esa ikkala sohani ozod qiladi.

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
- `pos`: ochilish yo'nalishi; `'top'`, `'bottom'`, `'left'`, `'right'` qiymatlarini qabul qiladi, default — `'top'`. `'start'` yoki `'end'` ishlatilganda, izoh puchagi sahifa yozish yo'nalishiga qarab avtomatik ravishda tomonini o'zgartiradi.
- `cls`: ildiz tugunga qo‘shiladigan qo‘shimcha sinf nomi
- `[setOpen, unmount]` ni qaytaradi: `setOpen(open, extra_cls)` boshqariladigan yoqish-o‘chirish va qo‘shimcha holat sinflari (masalan, `'Done'`) uchun, `unmount()` esa o‘rnatishdan chiqarish va tozalash uchun ishlatiladi
