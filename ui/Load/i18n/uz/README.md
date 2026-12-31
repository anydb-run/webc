# Sof CSS yuklanish animatsiyasi

`Load`ni alohida ulash orqali halqasimon yuklanish animatsiyasini ko‘rsatish mumkin. Sahifada `Lg` allaqachon ulangan bo‘lsa, uning rang sxemasi va shisha fonidan foydalaniladi; halqaning rangini `--c-load` orqali ham sozlash mumkin. Komponent dinamik effektlarni kamaytirishga oid tizim sozlamalariga avtomatik moslashadi va JS runtime talab qilmaydi.

## Integratsiya bo‘yicha asosiy nuqtalar

`Load` tugunini kutish maydoniga joylashtiring. So‘rov boshlanganda konteynerga `aria-busy` holatini qo‘shing, tugagach esa indikatorni olib tashlab, ushbu holatni tiklang. Tugma ichida `Load Sm`dan foydalaning va bir vaqtning o‘zida tabiiy `disabled`ni belgilang; uni qachon tiklashni chaqiruvchi tomon nazorat qiladi.

## Foydalanish misoli

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Uslub sinflari tavsifi

- `.Load`: standart `24x24px` halqasimon yuklanish indikatori
- `.Load.Sm`: ixcham `16x16px` qator ichi yoki tugma o‘lchamidagi indikator
- `.Load.Big`: `36x36px` ko‘zga tashlanadigan yuklanish indikatori
- `.LoadBox` yuklanish animatsiyasini kontent maydonining markazida ko‘rsatadi; uning standart minimal balandligi `120px`ni tashkil etadi.
- `.LoadBox.LoadFloat` yuklanish animatsiyasini ko‘rish maydonining o‘rtasida ko‘rsatadi; bu usul pop-up kod hali to‘liq yuklanmagan va sahifada pop-up konteyneri mavjud bo‘lmagan bosqichda qo‘llanadi. U bosinganlarni to‘sib qo‘ymaydi.
