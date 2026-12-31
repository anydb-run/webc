# Lokal saqlashni sahifa holati bilan ikki tomonlama bog‘lash

Brauzerda kalit nomi bo‘yicha matnni bog‘lang. localStorage ni o‘qish va yozish uchun [store](https://webc.site/zh/ui/store), bir sahifadagi instanslarni sinxronlashtirish uchun [rx](https://webc.site/zh/ui/rx), hamda tablar o‘rtasida storage kuzatuvini ulashish uchun [dom](https://webc.site/zh/ui/dom) dan qayta foydalaning.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` ga bo‘sh bo‘lmagan kalit nomi va yangilash funksiyasi o‘tkaziladi. Dastlabki bog‘lash paytida `apply(value)` darhol chaqiriladi. Yozuv mavjud bo‘lmasa yoki saqlash imkoni bo‘lmasa, bo‘sh matn o‘tkaziladi.
- `save(value)` matnni yozadi va boshqa bir xil nomdagi bog‘lanishlarga xabar beradi, biroq xabarni boshlagan tomonga qaytarmaydi. Takroriy qiymatlar haqida xabar berilmaydi. Tablar o‘rtasida o‘zgartirish yoki yozuvni o‘chirish sodir bo‘lganda, ushbu kalit qayta o‘qiladi.
- Turli maydonlar uchun turli kalit nomlaridan foydalaning. Saqlash imkoni bo‘lmasa ham, joriy sahifadagi ulangan instanslarni sinxronlashtirish mumkin.
- `unbind()` bog‘lanishni bekor qiladi va ushbu chaqiruvda qaytarilgan yozish funksiyasini o‘chiradi. Uni takroran chaqirish mumkin.
