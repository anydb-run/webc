# Ko'p tilda uch o'lchamli yozuv

Tarjima glif belgilari bilan sinxron kontur chiziladi. Avval eskizga diagonal chiziqlar suriladi, pastiroq prokladkalar va balandroq yuqori qavatdagi boʻsh toʻrsimon tuzilmalar koʻtariladi, soʻngra pastdan yuqoriga toʻq rang qoʻshiladi. Birlashishda eskiz sʻoʻnadi, diagonal chiziqlar faqat eskiz chiziqlari ichida qoladi, glif doʻnglari (counter) shaffof qolinadi. Brauzer shrift, ligatura va qator almashtirish uchun masʼuldir; koʻp qatorli matnda koʻtarilish balandligi faktik glif yuqori chekara bilan cheklanadi.

Uch oʻlchamli [soʻz belgisi](../../../Word3d/i18n/zh/README.md) yoniga faqat matndan iborat bir `.Brief` qoʻyish kifoya. Mustaqil ishlatilganda host qurilma, [soʻz belgisi parametrlari](../../../wgpu/draft/letter.js) va kadr siklini taqdim etadi.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Boshlashdan oldin `pose` ga yuz gradatsiyasining uch rangi va yon devor rangini yozing. Har kadrda parametrlarni yangilang va `draw(progress, force)` ni chaqiring; yozuv progressi 0 dan 1 gacha bo'ladi. O'lcham, shrift va tarjima o'zgarishlari host'ni qayta formatlashga uyg'otadi.
- Canvas topshirilgandan keyin asl matn tugunini o'z ustiga oladi, ikkinchi matn qatlamini qo'shish shart emas. Host ko'rinmas bo'lsa yoki dinamik effektlar kamaytirilsa `hide()` ni, yechishda `dispose()` ni chaqiring. Bo'sh matn, ko'p tugunli kontent va canvas yaratib bo'lmaydigan muhit asl formatlashni qo'llaydi.
- [Xitoy chiziqlari](../../js/han.js) faqat ko'rinish tartibini nazorat qiladi. Har bir o'n o'ngli raqam jufti x va y koordinatalarini ketma-ket ifodalaydi, bo'sh joy qalamni ko'tarishni anglatadi. Sozlanmagan belgilar o'qish tartibida glif bo'ylab ochiladi, bog'lanish va kombinatsion belgilar butun qator formatlashini saqlaydi.
