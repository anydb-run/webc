# @webc.site/compile

[oxc-parser](https://www.npmjs.com/package/oxc-parser) va [magic-string](https://www.npmjs.com/package/magic-string) asosida yaratilgan frontend kompilyatsiya davrati vositalari kutubxonasi.

Uchta asosiy kompilyatsiya vazifasini bajaradi: komponentlardagi `$i18n` chaqiruvlarini qayta yozish, `.nt` tarjima rekordlarini tekshirib, ixcham til paketlari sifatida jamlash, shuningdek, manba kodidagi nisbiy va uchinchi tomon paketlariga bog‘liqliklarni skanerlash.

## Ishlatish

Namuna [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js) dan olingan:

```js
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nTransform } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/deps.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

const SRC =
  "import { $i18n } from '@webc.site/i18n'\n" +
  "import { $txt } from '../dom/_.js'\n" +
  "import helper from './helper.js'\n\n" +
  'export default (el, name) =>\n' +
  '  $i18n((hello) => {\n' +
  '    $txt(el, hello(name) + helper())\n' +
  '  })\n'

// $i18n callback funksiyasini ishlab chiqarish holatidagi massiv indekslari orqali kirishga aylantirish va source map yaratish
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Манба коднинг нисбий модуль йўли ва учинчи томон npm пакетининг номини ажратиб олади
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Tekshirish va Web ESM til paketini tuzish
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Salom, $[name]\n'
  )
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/en/_.nt'),
    'hello: Hello, $[name]\n'
  )

  await checkNt({ dir_li: ['ui'], cwd: work_dir, from_lang: 'zh' })
  const web_res = await compileNt({
    dir_li: ['ui'],
    cwd: work_dir,
    from_lang: 'zh'
  })

  console.log(
    'web assets:',
    web_res.asset_li.map((a) => a.filename)
  )
} finally {
  rmSync(work_dir, { recursive: true, force: true })
}
```

## Interfeys

### i18nTransform

`@webc.site/compile` ning standart kirish nuqtasidan eksport qilinadi, imzo `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`：

- `@webc.site/i18n` dan olingan `$i18n` ni import qilish va chaqirishni `i18nReg` (ishlab chiqarish rejimi) yoki `i18nDev` (ishlab chiqish rejimi) bilan almashtiring
- Текшириш колбэки албатта стрелка-функция бўлиши ва шаклий параметрларининг барчаси соф идентификаторлардан иборат бўлиши керак; у яширилмаган параметрларга ишораларни доира занжири доирасида хавфсиз қайта ёзади (`{ hello }` -> `{ hello: _l[0] }` каби объект қисқартирилган атрибутларининг кенгайтирилишини қўллаб-қувватлайди)
- `{ code, map, changed }` qaytariladi; `$i18n` qo‘llanilmagan taqdirda, o‘zgartirilmagan holda `changed: false` qaytariladi.

### Mustaqil komponentlarni paketlash konvertatsiyasi

Xuddi shunday `@webc.site/compile` standart kirish nuqtasidan ham eksport qilinadi:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: `$i18n(...)` ni mustaqil ESM runtime chaqiruvi `i18nComp(import.meta.url, ...)` ga qayta yozadi
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: birinchi qadam natijasidagi `cssLoad` va `../` nisbiy importlarini nashr ildiz katalogi tuzilmasiga qayta yozadi, siqilgan CSS va takrorlanmagan `./svg/<hash>.js` havolalarini kiritadi hamda `./i18n/<comp>/` ni qayta yo'naltiradi

### Асбоблар ва версияларни ўқиш

`@webc.site/compile/fs.js` dan import qilish:

- `posNorm(path_str)`: yo‘lni POSIX standartidagi ustun belgili yo‘lga bir xil shaklga keltirish:
- `realDir(path_str)`: simvolik havolalarni normalashtirib, yo‘lning haqiqiy katalog yo‘lini aniqlash:
- `isDir(path_str)`: yo‘l mavjudligini va u katalog ekanini tekshirish:
- `sha(input, len = 12, enc = 'base64url')`: қисқартирилган SHA-256 хулосасини ҳисоблаш
- `csvSplit(li)`: vergul bilan ajratilgan, takrorlanmagan va bo'sh elementlarsiz parameterlar ro'yxatini bo'lish
- `pkgVerRead(dir, fallback = '0.1.0')`: maqsadli katalogdagi `package.json` fayldan versiya raqamini o'qish

### compileNt

`@webc.site/compile/nt.js` dan import qilinadi, belgilangan katalog ostidagi `i18n/<til>/_.nt` bandlari skanerlanadi va [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) hamda [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) orqali til paketlariga kompilyatsiya qilinadi:

- Konfiguratsiya `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }` ni qabul qilish
- Deport default ESM massivi va strelkali funksiyali modulni chiqarish; kerak bo'lsa minimal HTML-escape ni ichiga kiritish; har bir `manifest` elementiga `lang_li` ham yoziladi
- Rivojlantirish holati yoki `demo_only` rejimida har bir komponent/demonstratsiya paketini `<comp_key>/<lang>.js` ko'rinishida alohida chiqarish; ishlab chiqarish rejimida asosiy komponentlarni tillar bo'yicha jamlaydi va SHA-256 xulosasining dastlabki 12 belgisini base64url ko'rinishida fayl nomi sifatida ishlatadi; mavjud bo'lmag'an tushunchalar avtomatik ravishda manba tilidagi qiymat bilan to'ldiriladi va `diag_li` ga yoziladi
- `{ manifest, asset_li, diag_li }` ni qaytaradi

### checkNt

`@webc.site/compile/nt.js` dan import qilinadi, statik tuzilma va sintaksis boʻyicha oldindan tekshiruv bajariladi:

- `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }` sozlamalari qabul qilinadi
- Har bir til katalogida maksimal bitta `_.nt` fayl mavjudligi majburlanadi, kalit nomlar identifikator meʼyoriga mos kelishi va qiymatlar faqat qator yoki qator massivi boʻlishi shart etiladi, hamda [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) oʻzgaruvchi slottlari toʻgʻriligi tekshiriladi

### Qaramliklarni skanerlash va tekshirish

`@webc.site/compile/deps.js` dan import qilish:

- `importScan(code, file_path = 'input.js')`: statik `import` va literal dinamik `import()` operatorlarini tahlil qilib `{ rel_li, pkg_li }` ni qaytaradi; takrorlanmalarni avtomatik tozalaydi hamda `node:` va `bun:` ichki protokollarni filtrlaydi
- `bareImportFind(out_dir, skip_name = '')`: qurilish mahsulotlaridagi `.js` fayllarni rekursiv skanerlab, hali ham yalang npm-paket importini saqlab qolgan birinchi `[rel, pkg_li]` ni qaytaradi (barchasi yo'q qilinganda `null` qaytariladi)

### Xato kodlari va doimiylar

`@webc.site/compile/const.js` dan import qilinadi:

- Raqamli xato kodlari: `ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- Rejim doimiylari: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`
