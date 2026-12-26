# Rasmiy veb-sayt bosh sahifasining 3D logotipi

Yassi kontur chizig‘i, diagonal kesim, seramik qatlamli suyuqlik bo‘yoq qulurishi, uch o‘lchovli chiziqli ramka tortish, asosiy yuzada suyuqlik bo‘yoq qulurishi, shuningdek keyinchalik diagonal kirib kelish, prujinali osilib turish va bosish orqali qayta oynash imkoniga ega uch o‘lchovli belgilar qo‘llab-quvvatlanadi. [Stage3d](../../../Stage3d/i18n/zh/README.md) orqali statik rasm va canvas o‘rtasida almashtiriladi, [wgpu](../../../wgpu/i18n/zh/README.md) asosida WebGPU renderlash boshqariladi; qurilma mavjud bo‘lmasa yoki dinamik effektlarni kamaytirish yoqilgan bo‘lsa, ichki SVG ko‘rsatiladi.

Konteyner bir vaqtning o‘zida `Stage3d` va `Logo3d` ni e’lon qilishi hamda kanvas birinchi bola element bo‘lishi kerak, konteyner kengligi uslub orqali belgilanadi. Zaxira SVG JS `import` orqali [Stage3d](../../../Stage3d/i18n/zh/README.md) ga uzatiladi va faqat harakat effektlari kamaytirilganda, WebGPU mavjud bo‘lmaganda yoki xatolik yuz berganda o‘rnatiladi.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Ixtiyoriy: hajmli so‘z belgisini sinxron boshqarish
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`: `host` — kanvasli konteyner, `companion` — ixtiyoriy hamroh komponent (masalan, [hajmli so‘z belgisi](../../../Word3d/i18n/zh/README.md)).
- Sinxron tarzda soʻz belgisi uzatilganda, asosiy sarlavha va qisqacha tavsif bir vaqtda yozilishni boshlaydi, boʻsh asos chizigʻi yozuv jarayonida uzayadi. Loyiha oʻz joyida dik chiziqlarini tortadi, soʻngra pastroq oʻrta qatlam toʻloqchasini va yuqoriroq, diksiz boʻsh yuqori qatlam karaskasini koʻtaradi, keyin kesishmas tartibda suyuqlik kiritib, loyihaga qaytadi. Ikonkani bosib qayta oynatish. Matnning umumiy davomiyligi [animatsiya jadvali](../../js/timing.js) dagi `TITLE_DRAW` orqali sozlanadi, ikonkining uchib kirish tezligi oʻzgarmay qoladi.
- `unmount()` idempotent yukdan tushirish funksiyasini qaytaradi; chaqirilgandan so‘ng sikl to‘xtaydi, ko‘rsatkich bog‘lanishi uziladi va GPU resurslari bo‘shatiladi.
