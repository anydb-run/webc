# Belgilar bo'yicha kartalarni saralash uchun pastga ochiladigan tanlovchi

Xizmat tomonidan bevosita chiqarilgan `.TagFilter` pastga ochiladigan ro'yxatini (`ui/Select`ning DOM tuzilmasi) interaktiv `Select`ga gidratlashtiring; belgi tanlangach, scope ichidagi mos kelmaydigan `.TlCard`lar hamda ko'rinadigan kartasi bo'lmagan `.TlYear`lar yashirilsin.

## Ulash bo‘yicha asosiy jihatlar

`tagFilter(scope)` ga filtr paneli va vaqt chizig‘i kartochkalarini bir vaqtda o‘z ichiga olgan ildiz tugunini uzating. Filtrlash faqat shu konteynerga ta’sir qiladi. Asosiy panel va tortma panelning har biriga bir marta bog‘lang; yo‘q qilish paytida ularning tegishli tozalash funksiyalarini alohida chaqiring. Ixtiyoriy ikkinchi parametr dastlab tanlangan teg qiymatini belgilash uchun ishlatilishi mumkin; u qoldirilganda barchasi tanlanadi.

## Ishlatish misoli

```js
// Sahifadan bevosita chiqarilgan yoki klonlangan scope ichida .TagFilter va .TlCard[data-tag] mavjud bo'ladi
const un = tagFilter(scope)
```

## Kelishuvlar

- Variant tugunlari `.Opt[data-val]` bo'lib, bo'sh `data-val` barchasini anglatadi; `.OptTxt` belgi nomi, ixtiyoriy `.OptMeta` esa maqolalar sonini bildiradi
- Kartalar `.TlCard[data-tag]` bo'lib, bo'shliq bilan ajratilgan belgi sluglaridan tashkil topadi
- Bekor qilish funksiyasini qaytaring; klonlangan yashirin panel tarkibiga ushbu funksiyani qayta chaqirish mumkin, har biri mustaqil saralashni amalga oshiradi
