# Ikonka bilan sinxronlashtirilgan 3D logotip

Asosiy belgi bilan WebGPU qurilmasi, ko'rsatkich kiritishni va kadr siklini umumiy ishlatadi. So'z belgisi va qisqacha tavsif sinxron ravishda chiziqma-chiziq chiziladi: avval ikki o'lchovli eskiz ustiga qiy chiziqlar teriladi; eskiz o'z joyida qoladi, o'rtacha qatlam yostiqchasi va undan yuqoriroq 3D ramka bo'sh iskelet ko'rinishida ko'tariladi, so'ngra vaqt farqi bilan sekin suyuqlik kiritiladi. Jism o'z joyiga tushganda eskiz asta xiralaydi. Istalgan qator ustiga sichqoncha keltirilganda yoki qisqa bosilganda, ikkala qator bir xil pozitsiyada birgalikda yuqoriga-pastga harakatlanadi, belgi esa shunga mos ravishda buriladi.

```pug
.HeroRow
  .Stage3d.Logo3d.HeroMark(aria-hidden="true")
    canvas
  .H1
    h1.Stage3d.Word3d
      canvas(aria-hidden="true")
      span WebC
    .Brief= t.brief
```

```js
import word_svg from '../../ui/Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../../ui/Logo3d/js/const.js'

const unmount = Logo3d(mark, Word3d(track, word_svg, WORD_THEME))
```

Ota konteynerda faqat `--hero-aspect` (ko'rinish oynasi kengligi va balandligi nisbati) o'rnalanadi. So'z belgisining SVG manba kodi JS da `?raw` orqali import qilinadi, ranglar va chiziq qalinligi `theme` parametri orqali uzatiladi, `--hero-word` undan so'ng ishlatilmaydi. Sarlavha va qisqacha tavsif tipografikasi [Hero](../../../Hero/i18n/zh/README.md) da ko'rsatilgan.

- SVG glif talablari: barcha harflar chapdan o'ngga bitta yo'lga birlashtiriladi, ichki bo'shliq tashqi konturga zich joylashadi, faqat absolyut koordinatalar `M/L/H/V/Q/Z` ishlatiladi va yo'l yopiladi, gorizontal diapazonlar bir-biriga tushmaydi. 0%, 55%, 100% uch rangli vertikal gradient qo'llanadi; birinchi `<use>` da `y` siqilish qalinligi va yon devor rangini belgilash uchun ishlatiladi, ikkinchisi yuzani chizadi, ranglar barcha olti xonali o'n oltilik kodda ifodalanadi.
- Sinxron funksiyasi `track(out, pose)`: [Xatbelgi sozlamalari](../../../wgpu/draft/letter.js) da aniqlangan siljish miqdorini kirita olish, [Uch o'lchamli tavsif](../../../Text3d/i18n/zh/README.md) jarayonini (0 dan 1 gacha) qaytaradi.
- [Shakllanish jarayoni](../../js/form.js) standart holda `form(out, t)` ni chaqiradi, bunda `t` — 0 dan 1 gacha bo'lgan umumiy jarayon. Ikonkalar yig'ilishini yoki olib tashlashini kuzatish kerak bo'lganda [Yig'ish funksiyasi](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` va `assembly(out, time, paper, face, written = 1)` chaqiriladi. `assembly` `FORM` ni qaytaradi, uni to'g'ridan-to'g'ri tavsifga uzatsangiz, yozuv sinxron ravishda bajariladi, `written` yozuv tugash vaqtini belgilaydi.
- `HATCH` asl nashr qiyshiq chiziqlari jarayonini boshqaradi, `GAP` va `SPACER` o'rta qatlam to'siqchalari orasidagi masofa va to'ldirishni boshqaradi, `FRAME` qiyshiq chiziqsiz yuqori qatlamdagi bo'sh suyak qalinligini boshqaradi, `FILL` asosiy suyuqlik yuzasini boshqaradi, `LAYER` yozuv yuzasi va asl nashr orasidagi masofani boshqaradi. [Proyeksiya parametrar](../../js/projection.js) ichidagi `CLEARANCE` faqat asosiy sarlavha suzish balandligini oshiradi, o'lchov birligi — harf balandligi.
- `SWEEP` bukilmalar tarqalishini boshqaradi. `PULL`, `DUST` va `CLOCK` ikonkaga yaqin tomondagi kuchlanish va zarralarni boshqaradi; tinch holatda nolga qaytadi.
- So'z belgisi va 3D qisqacha tavsif parallel boshlashni qo'llab-quvvatlaydi; parametr barqarorlashgach yuborish to'xtatiladi; dinamik effekt o'chirilganda, ko'rish maydonidan chiqilganda yoki qurilma yo'qolganda yashirin glif va to'liq qisqacha tavsif tiklanadi.
