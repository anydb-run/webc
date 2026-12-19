# Bir bosishda ikonka tugmasini nusxalash komponenti (burbulcha koʻrsatma va avtomatik qayta tiklash bilan)

Курсор устидан ўтганда «Нусхалаш» кўрсатилади. Буферга ёзилгандан сўнг «Нусхаланди», браузер ёзишни рад қилганда «Нусхалаш муваффақиятсиз» кўрсатилади. Ишора икки сониядан сўнг автоматик равишда қайта ўрнатилади.

## Интеграция асосий нуқталари

Матнни олиш функциясини `Copy(dom, textGet)` га ўтказинг. Масалан, киритиш майдони мазмунини нусхалаш учун `Copy(dom, () => input.value)` ишлатилади — қиймат фақат босилганда ўқилади. Матн ўзгарганда қайта монтаж қилиш талаб этилмайди. Саҳифадан чиқилганда қайтарилган бекор қилиш функциясини чақиринг.

## Foydalanish misoli

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Parametr tavsifi

- `dom`：ulashish uchun maqsad tugun
- `textGet()`：har bir bosishda nusxalanishi kerak bo‘lgan matnni o‘qiydigan funksiya, albatta satrni qaytarishi kerak
- Qaytariladigan qiymat: `unmount()` tozalash funksiyasi — voqealarni, taymerlarni va til obunalarini yoʻq qiladi
