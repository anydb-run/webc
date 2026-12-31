# Foydalanuvchi tasdig‘ini kutgandan keyin amalni bajarish

Tokenni yangilash, yozuvlarni o‘chirish kabi qayta tasdiqlashni talab qiladigan amallar uchun mos keladi. Tasdiqlash bosilsa `true`, bekor qilish, Esc, qoplamaga yoki pastdagi yopish tugmasiga bosish `false` qaytaradi. Pop-up yopilgach va avvalgi fokus tiklangach, chaqiruvchi talabni boshlashga qaror qiladi.

```js
if (await Confirm('Tokenni yangilaysizmi?')) await refresh()
```

## Tugmalarni amal nomiga ko‘ra belgilash

```js
const accepted = await Confirm(
  'Tokenni o‘chirasizmi?',
  'O‘chirilgandan keyin tiklab bo‘lmaydi, bog‘langan ilovalar kirish huquqini yo‘qotadi.',
  'Tokenni o‘chirish',
  'Saqlash'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` `Promise<boolean>` qaytaradi. Sarlavha majburiy; tushuntirish avvaldan yashirin, tugmalar standart ravishda «Tasdiqlash» va «Bekor qilish» ko‘rinishida chiqadi.
- Barcha matnlar sof matn sifatida namoyish etiladi. Ochilganda fokus bekor qilish tugmasida bo‘ladi; Tab yordamida tugmalar o‘rtasida almashish, Enter yoki bo‘shliq yordamida joriy amalni bajarish mumkin.
- Har bir chaqiruv mustaqil holda kutiladi. Ustma-ust ochilganda, Esc faqat eng yuqori qatlamdagi dialogni bekor qiladi.

## Matnni yangilash va oldindan yopish

```js
const [result, init, close] = confirmOpen('Tokenni o‘chirasizmi?')
init('Tokenni o‘chirasizmi?', 'O‘chirilgandan keyin tiklab bo‘lmaydi.', 'O‘chirish', 'Saqlash')
```

- Sahaning `$i18n` qaytish funksiyasida `init(title, detail?, accept?, cancel?)` funksiyasini chaqirib, matnni joyida yangilash va fokusni saqlab qolish mumkin. Tugma matnlari standart ravishda tilga ko‘ra yangilanadi.
- Sahifa yechilganda `close()` funksiyasini chaqiring; bu faqat ushbu tasdiqlashni bekor qiladi, takroran chaqirish ta’sir ko‘rsatmaydi. `await result` qaytaradigan qiymat `await Confirm(...)` bilan bir xil.
- [Box](https://webc.site/zh/ui/Box) joylashuvini o‘zgartirib yaratganda, `confirmMount(card, done)` `[init, unmount]` qaytaradi. Tugma bosilganda `done(true)` yoki `done(false)` chaqiriladi; yopish va yechishni tashqi qatlam boshqaradi.
