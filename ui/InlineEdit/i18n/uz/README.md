# Matnni joyida bitta qator sifatida tahrirlash

Ishlatuvchi nomi, laqab kabi qisqa matnlar uchun mos. Qalam belgisini bosing yoki joriy qiymatga ikki marta bosing — kirish maydoni ko'rsatilayotgan qatorni almashtirib, asl matnni tanlaydi. Enter yoki tik belgisini bosib saqlang, Esc yoki X belgisini bosib bekor qiling. Fokus boshqa joyga o'tsa, qoralama saqlanib qoladi.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('Ishlatuvchi nomi', 'Bu ishlaturuvchi nomi allaqachon band')
```

- `rename(value)` bosh va oxiridagi bo'shliqlar olib tashlangan matnni oladi. Muvaffaqiyatli saqlanganda `1`, rad etilganda `0` qaytaradi, tarmoq xatosida bevosita xato tashlaydi. Asinxron qaytarishni qo'llab-quvvatlaydi.
- Bo'sh mazmun yuborilmaydi. Mazmun o'zgarmasa, darhol yopiladi. Saqlash muvaffaqiyatsiz bo'lsa, kirish saqlanib qoladi va o'zgartirilgandan keyin qayta sinash mumkin. Faqat o'zgarish amalda muvaffaqiyatli bajarilgandagina, agar mavjud bo'lsa, `onSaved(value)` chaqiriladi.
- So'nggi parametr — asl kirish maydonining `autocomplete` qiymati, standart holatda `off`.
- `init(title, invalid?)` yorliq va rad etish bildirishnomasini yangilaydi. Til almashtirilganda qayta chaqirish mumkin, joriy kirish o'zgarmay qoladi.
- Tashqi tugma `start()` ni chaqirib tahrirlashni boshlashi mumkin. Sahifadan chiqilganda `unmount()` chaqiriladi.

Bir nechta kirish maydonini birgalikda yuborishda [EditRow](https://webc.site/zh/ui/EditRow) ning `editForm` yordamida formani alohida sahifada joylashtirish mumkin.
