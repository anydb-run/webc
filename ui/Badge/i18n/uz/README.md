# Hisob belgilari va holat pilulasi uslublari

Sof uslubdagi shisha mikro dorivor pilula belgisi (`.Badge`), `.BtnC`/`.BtnP` bilan bir xil shisha yuz (`--bg-ctl`), ipkabi chegaralar va yumshoq soyadan foydalanadi; standartda teng enli raqamlar joylashuvi ishlatiladi, o'zida oddiy, asosiy rangli, muvaffaqiyatli va ogohlantiruvchi semantik variantlari mavjud.

## Integratsiya bo‘yicha asosiy nuqtalar

Uslublarni import qilingach, `Badge` ni hisob tuguniga qo‘shish kifoya. Miqdorni yangilashda matnni bevosita o‘zgartiring, holatni almashtirishda esa `Ok`, `Err` kabi sinflarni almashtiring — dastlabki sozlash yoki obuna bo‘lish shart emas. Holatni rang orqali ifodalashda matnli tushuntirishni ham saqlang.

## Ishlatish misoli

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Uslub sinflari tavsifi

- `.Badge`: asosiy shisha hisob pilulasi (`20px` balandlik), `tabular-nums` teng enli raqamlari yoqilgan
- `.Badge.Main`: asosiy rangli chegarali matnli belgi
- `.Badge.Ok`: yashil chegarali matnli belgi
- `.Badge.Err`: qizil chegarali matnli belgi
