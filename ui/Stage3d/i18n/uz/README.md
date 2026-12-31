# Uch o'lchamli canvas va statik zaxira rasm

Standart holdida WebGPU to'g'ridan-to'g'ri ishga tushiriladi, o'rin bosuvchi rasm chizilmaydi va taylanish vaqti belgilanmaydi. Faqat dinamik ta'sirlarni kamaytirish, WebGPU mavjud bo'lmasligi, boshlash yoki chizishda xato yuz berishi hamda qurilma yo'qolgan holatlarda JS tomonidan `<img class="StageFallback">` dinamik ravishda qo'shiladi va birinchi kadr tiklangach avtomatik olib tashlanadi.

```html
<div class="Stage3d Mark" aria-hidden="true"><canvas></canvas></div>
```

```stylus
.Mark
  width 160px

  &>canvas
    inset 0
    width 100%
    height 100%
```

```js
import logo_url from './res/logo.svg'

const unmount = Stage3d(host, poseMake, render, animate, companion, logo_url)
```

- `fallback_url`: JS `import` orqali yuklanadigan statik zaxira SVG manzili. CSS endi `::before` yoki `--stage-image` dan foydalanmaydi.

- `poseMake()`: ushbu instansiya uchun animatsiya holatini yaratadi.
- `render(device, canvas, pose)`: asinxron tarzda `[draw, stop, drop]` qaytaradi. Ekranni yuborish imkoni bo'lmasa, `draw(force, rect)` `false` qiymatini qaytaradi; `drop()` tinch holat paytida vaqtinchalik render qo'shimchalari bo'shatilishini imkon beradi.
- `animate(host, pose, frame, hide, connect)`: haydovchi siklni va kirish signalini bog'laydi, tozalash funksiyasini qaytaradi. `frame(force, rect, idle)` yolg'iz qiymatni qaytarganda ushbu kadr `SKIP` qaytaradi, tinch kadr esa `STOP` qaytaradi; `hide?.()` ko'rinish maydonidan chiqishda, sahifani yashirishda yoki dinamik effektlarni kamaytirishda sinxron holatni tiklash uchun ishlatiladi.
- `companion`: ixtiyoriy hamroh canvas (masalan, [3D logo](../../../Word3d/i18n/zh/README.md)), `(device, host, pose)` qabul qiladi va `[sync, release, reset, connect, rest]` qaytaradi (oxirgi ikkitasini tashlab bo'ladi). Hamroh canvasda xato yuz bersa, asosiy chizish davom etishiga to'sqinlik qilmaydi.
- Birinchi o'rnatishda dinamik effektlar kamaytirilgan bo'lsa, komponent qurilmaga so'rov yubormaydi; dinamik effektlar tiklangach boshlang'ish so'zlashuvini amalga oshiradi. Qurilma mavjud bo'lmasa, boshlang'ish so'zlashuvi muvaffaqiyatsiz bo'lsa, chizishda xato yuz bersa yoki qurilma yo'qolaversa, statik rasm saqlanib qoladi va avtomatik qayta urinish amalga oshirilmasligi.
- Idempotent bo'shatish funksiyasi `unmount()` qaytariladi; asinxron boshlang'ish so'zlashuvi davomida bo'shatilsa ham sikl qayta ishga tushirilmaydi.

## Ehtiyoj bo'yicha sahna yuklash

Bosh sahifa ko'rinishida `Stage3d/lazy.js` dan `lazyStage` ni import qiling. Renderer, mesh va shader importlarini sahna moduli ichiga joylashtiring; default eksport konteyner qabul qilib, unmount funksiyasini qaytaradigan mount funksiyasi bo'lsin. Ko'rinish statik joylashuv uslublariini oldindan import qiladi.

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

Brauzer WebGPU ta'minlamasa yoki foydalanuvchi dinamik effektlarni kamaytirishni yoqsa, faqat zaxira tasvir ko'rsatiladi. Dinamik effektlar tiklangach sahna yuklash boshlanadi. Import muvaffaqiyatsiz bo'lsa zaxira tasvir saqlanib qoladi; unmount dan keyin tugallangan import animatsiyani ishga tushirmaydi.
