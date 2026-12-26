# Qidiriladigan davlat yoki hudud tanlov qutisi

Ro‘yxatni ochib to‘g‘ridan-to‘g‘ri tanlang yoki joriy til nomini, inglizcha nomini, ikki xonali hudud kodini yoki telefon prefiksini kirita qidiruv olib boring. Tasdiqlash uchun strelka tugmalari va Enter, bekor qilish uchun Esc dan foydalaning. Kiritish qutisida lokalizatsiya qilingan nom ko‘rsatiladi, qaytarish funksiyasi esa barqaror ikki xonali hudud kodini qaytaradi.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` boshlang‘ich hududni odatda joriy interfeys tiliga qarab aniqlaydi. Til almashtirilganda tanlangan variantlar va kiritilayotgan qidiruv so‘zi saqlanib qoladi.
- `input` — tabiiy kiritish qutisi. `getVal()` tasdiqlangan hudud kodini qaytaradi. `isEditing()` qidiruv bajarilayotganini bildiradi.
- `setVal(code, notify = false)` tanlovni yangilaydi, odatda qaytarish funksiyasini ishga tushirmaydi. `unmount()` tugunlarni, tinglovchilarni va til obunalarini tozalaydi.
- Tanlovchi [SelectSearch](https://webc.site/zh/ui/SelectSearch) klaviatura interaktivligidan va virtual aylanma panelidan foydalanadi. U [InputPhone](https://webc.site/zh/ui/InputPhone) bilan birga [country](https://webc.site/zh/ui/country) ma’lumotlaridan foydalanadi. Har bir hudud faqat bir marta ko‘rsatiladi, bir xil prefiksga ega turli hududlarni alohida tanlash mumkin.
