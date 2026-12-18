# Suyuq shisha birlashtirilgan tugma tizimi

`Lg` dizayn tokenlari asosida birlashtirilgan o'lchamlardagi oddiy tugma, asosiy amal tugmasi, ogohlantirish tugmasi, doiraviy asbob tugmasi va ichki ikonka tugmasi taqdim etiladi.

## Ishlatilish misoli

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Stil klasslari tavsifi

- `.Btn`: oddiy shisha kapsula tugmasi, `.Main`（asosiy ko'k rang）、`.Err`（ogohlantirish qizil rang）va `.Pill`（yumaloq suyuq shisha kapsula）modifikatorlarini qo'llash mumkin
- `.BtnC`: `44x44px` doiraviy suzuvchi asbob tugmasi, `.Sm`（`28x28px` ixcham kichik doira tugmasi）modifikatorini qo'llash mumkin, ichki `.Ico` ikonka o'rni o'z ichiga oladi
- `.BtnP`：`.BtnC` bilan bir xil shisha kapsula asosidagi matnli pilula tugmalardan foydalanadi (balandligi `44px`, kengligi avtomatik moslanadi), `.A` joriy elementni bildiradi (ichkariga botiq soyasi)
- `.BtnIco`: `32x32px` ichki ikonka tugmasi（avtomatik siqilishdan himoya）
