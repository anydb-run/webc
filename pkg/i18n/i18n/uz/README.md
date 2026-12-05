# @webc.site/i18n

Web va [Lynx](https://lynxjs.org/) uchun yengil koʻp tilli runtime holat boshqaruvi va talabga koʻra yuklashchi.

`globalThis[Symbol.for('webc:i18n')]` orqali real vaqtdagi holat busini umuma qiladi, bir nechta onlayn import qilingan komponent yoki aralash yuklash instansiyalari joriy yorliqda til almashtirishni real vaqtda sinxronlashtirishini taʼminlaydi va `BroadcastChannel` orqali bir xil domenga ega boshqa yorliqlarga sinxronlashish imkonini beradi.

## Ishlatish

Namuna [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js) dan:

```js
import {
  LANG,
  i18nReg,
  i18nReset,
  langConf,
  langSet,
  onLang
} from '@webc.site/i18n'

const PACKS = {
    zh: [['Xush kelibsiz', ['Salom,', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Qoʻllab-quvvatlanadigan tillar, boshlangʻich til va asinxron til paket yuklashchisini sozlash
langConf({
  lang_li: ['zh', 'en'],
  lang: 'zh',
  prod_load: async (code) => PACKS[code]
})

const unWatch = onLang((code) => console.log('lang:', code)),
  unComp = i18nReg(0, ([title, greet]) => {
    console.log(LANG, '->', title, '|', greet('WebC'))
  })

await tick()
// Til almashtirilganda maqsad til paketini avtomatik yuklab, faol komponentlarni qayta ishlaydi
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## Interfeys

### Holat oʻzgaruvchilari

- `LANG`: joriy faol til kodini faqat oʻqish uchun eksport qiladi
- `LANG_LI`: sozlamadagi barcha mavjud tillar roʻyxatini faqat oʻqish uchun eksport qiladi

### langConf

`langConf(opts)` runtime sozlamasini tuzilishini yoki yangilaydi, nomlangan sozlama obyekti qabul qiladi:

- `lang_li`: mavjud til kodlari massivi
- `lang`: majburiy belgilangan boshlangʻich til; keltirilmaganda ketma-ket `localStorage.L`, `lang_li[0]` oʻqiladi yoki `'zh'` ga qaytadi
- `from_lang`: zaxira manba til kodi
- `lang_map`: til kodlaridan ishlab chiqarish til paketi manzillariga xaritalash obyekti
- `base`: ishlab chiqarish paketi nisbiy yoʻl prefiksi, standart `'/'`
- `dev_base`: rivojlantirish rejimida komponentga koʻra olish yoʻli prefiksi, standart `'/_i18n/'`
- `prod_load` / `dev_load`: maxsus asinxron yuklashchilar, cross-thread koʻprigi yoki xotira testlari uchun mos

### langSet

`langSet(code)` joriy tildan almashtiradi, lokal saqlashni yangilaydi va `BroadcastChannel('webc:lang')` orqali bir xil domenga ega boshqa yorliqlarga sinxronlaydi, keyin barcha obunachilarni xabar qiladi.

### onLang

`onLang(fn)` global til oʻzgarish callbackini roʻyxatdan oʻtkazadi; `LANG` tuzilgan boʻlsa darhol bir marta ishlaydi va ajratish funksiyasini qaytaradi.

### $i18n

Kompilyatsiya davridagi placeholder belgilash funksiyasi. [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) orqali oʻzgartirilmagan holda runtime da toʻgʻridan-toʻgʻri qoʻngʻir qilinganda istisno tashlaydi.

### Kompilyatsiya mahsuloti runtime interfeysi

Quyidagi funksiyalar kompilyatsiya pluggini yoki mustaqil komponent paketlovchisi tomonidan avtomatik ravishda qoʻngʻir qilinadi:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`: mustaqil eksport va onlayn URL komponentlariga moʻljallangan oʻz-oʻzini oʻz ichiga olgan talabga koʻra yuklash bogʻlanishi; `langConf` ochiq qoʻngʻir qilinmagan boʻlsa boshlangʻich tilni ketma-ket `localStorage.L`, `navigator.language` va `from_lang` dan moslaydi, `new URL(base_rel + lang + '.js', meta_url)` asosida til paketini yuklab keshlaydi
- `i18nReg(comp_id, apply)`: ishlab chiqarish butun paket rejimida komponent IDni bogʻlaydi, butun pakatni olishdan soʻng `bundle_li[comp_id]` orqali `apply` ni qoʻngʻir qiladi, soʻrov raqamlari bilan parallel tartibsiz yozishni oldini oladi
- `i18nDev(comp_key, apply)`: rivojlantirish rejimida `comp_key` asosida yagona komponent bandlarini olib, versiya raqami yangilash xuki roʻyxatdan oʻtkazadi
- `i18nDevDrop(comp_key)`: rivojlantirish rejimida komponent versiya raqamini avtomatik oshiradi, shu komponent keshini tozalab, joriy bandlarni darhol qayta oladi
- `devUrl(comp_key, code)`: `?v=` keshni buzish parametri bilan rivojlantirish paketi soʻrov URLini hisoblaydi
- `i18nApply(code, bundle_li)`: Lynx asosiy thread orqali fon tomonidan yuborilgan maʼlumotlarni qabul qilib, ishlab chiqarish keshiga joylashtiradi va tildan foydalanadi
- `i18nReset()`: runtime keshni qayta tiklaydi, `BroadcastChannel` ni yopib, obuna hamda sozlama holatini tozalaydi; birlik testlari ajratish uchun

### tplBind

`@webc.site/i18n/tpl.js` dan import qilinadi:

- `tplBind(entry_li)`: Lynx zich fragmentlar massivini (oddiy butun sonlar asl parametr interpolatsiya indeksini, yagona elementli massiv `[idx]` HTML escape interpolatsiyani ifodalaydi) qoʻngʻir qilingan satr yoki closure funksiya sifatida bogʻlaydi.
