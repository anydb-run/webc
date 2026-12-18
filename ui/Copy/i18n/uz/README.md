# Bir bosishda ikonka tugmasini nusxalash komponenti (burbulcha koʻrsatma va avtomatik qayta tiklash bilan)

Siyiq ikonka nusxalash nazorat elementi: sichqoncha ustiga olib kelganda yoki bosilganda suzuvchi burbulcha orqali holatni koʻrsatadi va ikki soniyadan keyin avtomatik qayta tiklanadi.

## Foydalanish misoli

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Parametr tavsifi

- `dom`：ulashish uchun maqsad tugun
- `textGet()`：har bir bosishda nusxalanishi kerak bo‘lgan matnni o‘qiydigan funksiya, albatta satrni qaytarishi kerak
- Qaytariladigan qiymat: `unmount()` tozalash funksiyasi — voqealarni, taymerlarni va til obunalarini yoʻq qiladi
