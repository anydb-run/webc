# Suyuq shisha birlashtirilgan tugma tizimi

`Lg` dizayn tokenlari asosida birlashtirilgan o'lchamlardagi oddiy tugma, asosiy amal tugmasi, ogohlantirish tugmasi, doiraviy asbob tugmasi va ichki ikonka tugmasi taqdim etiladi.

## Ulashish bo'yicha asosiy nuqtalar

Komponent kirish nuqtasida `./ui/Btn/_.js` faylini import qiling. Tugma voqealarini chaqiruvchi tomon bog'laydi. So'rov yuborilganda `button.disabled = true` deb belgilang, tugagach esa biznes holatiga qarab tiklang. Tasdiqlash kodi hisoblagichi davom etayotganida qulflangan holda qoldiring. Ikonkali tugma uchun o'qiladigan yorliq berilishi shart.

## Ishlatilish misoli

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Stil klasslari tavsifi

- `.Btn`: oddiy shisha kapsula tugmasi, `.Main`（asosiy ko'k rang）、`.Err`（ogohlantirish qizil rang）va `.Pill`（yumaloq suyuq shisha kapsula）modifikatorlarini qo'llash mumkin
- `.Btn.Add` matn oldida matn rangiga mos o'zgaradigan qo'shish belgisini ko'rsatadi, sichqoncha olib chiqilganda va bosilganda ham ko'rinib turadi. `.Main` yoki `.LgBtn` bilan birlashtirish mumkin.
- `.Btn.Multiline`: uzun matn avtomatik ravishda qatorlarga bo'linadi, tugma mazmun hajmiga qarab balandlaydi, tor ekranda yonma-yon amallar uchun mos.
- `.BtnC`: `44x44px` doiraviy suzuvchi asbob tugmasi, `.Sm`（`28x28px` ixcham kichik doira tugmasi）modifikatorini qo'llash mumkin, ichki `.Ico` ikonka o'rni o'z ichiga oladi
- `.BtnP`：`.BtnC` bilan bir xil shisha kapsula asosidagi matnli pilula tugmalardan foydalanadi (balandligi `44px`, kengligi avtomatik moslanadi), `.A` joriy elementni bildiradi (ichkariga botiq soyasi)
- `.BtnIco`: `32x32px` ichki ikonka tugmasi（avtomatik siqilishdan himoya）
