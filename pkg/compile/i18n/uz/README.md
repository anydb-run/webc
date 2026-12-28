# @webc.site/compile

JS'ni OXC orqali tahlil qilish, import bog'lanishlarini eslint-scope yordamida aniqlash, manba kodini MagicString orqali o'zgartirish va manba xaritalarini yaratish.

Uchta asosiy kompilyatsiya vazifasini bajaradi: komponentlardagi `$i18n` chaqiruvlarini qayta yozish, `.nt` tarjima rekordlarini tekshirib, ixcham til paketlari sifatida jamlash, shuningdek, manba kodidagi nisbiy va uchinchi tomon paketlariga bog‘liqliklarni skanerlash.

## Ishlatish

Namuna [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js) dan olingan:

```js
import { mkdirSync, mkdtempDisposableSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nFile } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/dep_li.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-compile-'))
const cwd = tmp.path,
  dir = join(cwd, 'ui/Demo'),
  file = join(dir, '_.js'),
  src =
    "import { $i18n } from '../$i18n/_.js'\n" +
    'export default (el, name) => $i18n(hello => { el.textContent = hello(name) })'

for (const [lang, text] of [
  ['zh', 'Salom,'],
  ['en', 'Hello, ']
]) {
  const folder = join(dir, 'i18n', lang)
  mkdirSync(folder, { recursive: true })
  writeFileSync(join(folder, '_.nt'), 'hello: ' + text + '$[name]\n')
}

await checkNt(['ui'], cwd)
const { manifest, asset_li } = await compileNt(['ui'], { cwd }),
  { code } = await i18nFile(src, file, cwd, 'zh', { mode: 'prod', manifest })

console.log(code, importScan(code, file))
console.log(asset_li.map(({ filename }) => filename))
```

## Interfeys

### i18nFile

`@webc.site/compile` dan import qilinadi. Kompilyator `$i18n/_.js` dan nisbiy import qilingan `$i18n` ni tanishadi, import aliaslarini qo'llab-quvvatlaydi. Ichki funksiya ichida bir nomli parametr yoki lokal o'zgaruvchi o'z holicha qoladi. Makros faqat to'g'ridan-to'g'ri chaqiriladi va bitta strelkaviy funksiyani qabul qiladi. Makrosni boshqa o'zgaruvchiga taqsimlash, bir nechta real argument uzatish yoki dekonstruksiya shaklidan foydalanish `ERR_MACRO_ARG` xatosini keltirib chiqaradi. Parametr nomlari asl lug'atda bo'lishi shart.

- `i18nFile(code, file_path, root, from_lang, options)` da `code` — modul manba kodi, `file_path` — modul mutlaq yo'li, `root` — komponent ildiz katalogi, `from_lang` — asl til. `options` ichida `mode`, `manifest` va `demo_manifest` mavjud, `mode` — `dev`, `prod` yoki `comp` bo'lishi mumkin, oxirgi ikkitasi `compileNt` tomonidan yaratilgan manifestlar. Makros import qilinmagan bo'lsa `undefined` qaytariladi va chaqiruvchi matnni o'z holicha saqlaydi. Makrosga tegilganda `{ code, map }` qaytariladi, mustaqil komponent rejimi `comp` manba xaritalarini yaratmaydi, `map` — `null`.
- Kompilyator joriy moduldan yuqoriga asl lug'atni qidiradi, `demo/` yoki loyiha ildiz katalogigacha. Komponent kirish nuqtasi va bo'lim kataloglaridagi yordamchi modullar ham shu qoidaga amal qiladi.
- Ishlab chiqish rejimi `dev` asl lug'at bilan kalit nomlarini to'g'ridan-to'g'ri tekshiradi, kalit nomlar bo'yicha dekonstruksiya qiladi va avtomatik ravishda `$i18n/dev.js` dan `i18nDev` ni import qiladi. Issiq yangilanish so'z bandlarining tartibini o'zgartirishga imkon beradi. `devLangCode` faqat so'ralgan komponent va tilni kompilyatsiya qiladi.
- Ishlab chiqarish rejimidagi callback asl lug'atdagi raqamli indekslar bo'yicha dekonstruksiya qilinadi. Agar `copy` indeksi 0, `failed` indeksi 2 bo'lsa, callback `(failed, copy) => …` kompilyatsiya qilinib `({2:failed,0:copy}) => …` ko'rinishida chiqadi.
- Ishlab chiqarish rejimi `prod` `manifest` asosida `i18nReg` ni, `demo_manifest` asosida onlayn demo uchun `i18nDemo` ni hosil qiladi. Mustaqil komponent rejimi `comp` komponentning o'z til paketi joylashuvini `i18nComp(import.meta.url, …)` orqali aniqlaydi.

`@webc.site/compile/intl/compile.js` dan import qilingan tilni kompilyatsiya qilish yordamchi funksiyasi:

- `devLangCode(comp_dir, from_lang, lang)`: komponent asl lug'ati va belgilangan til so'z bandlarini o'qiydi, ishlab chiqish rejimidagi til paketi modul kodini qaytaradi. Maqsad tili bo'lmasa asl til qayta ishlatiladi.
- `compRead(dir, from_lang)`: komponentning barcha tillarini o'qiydi, `{ keys, lang_li, fb_li, lang_map }` qaytaradi; asl lug'at bo'lmasa `undefined` qaytaradi. `keys` — kalit nomlardan raqamli indekslarga xarita, `lang_map` — tillardan lug'at obyektlariga xarita.

### Mustaqil komponentni chop etish

`webc dl` har bir komponentning o'z lug'atini to'g'ridan-to'g'ri o'qiydi, `compAssets` dan foydalanib til paketlarini yaratadi, rekursiv skanerlash va bo'lim kataloglaridan so'zlar aralashib ketishdan saqlaydi.

`@webc.site/compile/pub.js` dan `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])` import qilinadi. `code` — chop etiladigan modul manba kodi, `comp` — komponent nomi, ko'rsatilmagan bo'lsa umumiy blok sifatida ishlaydi, `min_css` — `cssLoad` chaqiruviga inline qilinadigan uslub matni, `svg_hash_li` — modul boshida import qilinishi kerak bo'lgan umumiy SVG hash ro'yxati. Funksiya o'zgartirilgan manba kod matnini qaytaradi: yuklab olinadigan versiyadagi nisbiy yo'llarni CDN yo'llariga o'zgartiradi, CSS va umumiy SVG ni kiritadi hamda import qilingan `i18nComp` chaqiruvini `./i18n/<comp>/` ga yo'naltiradi.

Komponentning global birikma sozlamalari bir xil katalogdagi `default.js` faylida joylashgan. `webc dl` tahrirlanadigan manba kodini saqlab qolar va uning bog'liqlarini to'playdi; `webc pub` kirish nuqtasini `komponent_ismi.default.js` ko'rinishida nashr etadi hamda `./_.js` va boshqa komponentlarni qabul qiluvchi nisbiy importlarni sinxron qayta yozadi.

### Fayl va tur asboblari

`@webc.site/compile/fs.js` dan import qilish:

- `posNorm(path_str)`: Yo'lni bitta POSIX oldinga qiyshiq chiziq (forward slash) formatiga olib keladi; bo'sh tasma berilganda `'.'` qaytariladi.
- `realDir(path_str)`: Simbolik havolalarni normalizatsiya qilib hal qilgandan keyingi haqiqiy katalog yo'lini qaytaradi; yo'l mavjud bo'lmasa, hal qilingan absolut yo'lni qaytaradi.
- `isDir(path_str)`: Yo'l mavjudligi va u katalog ekanligini tekshiradi.
- `isPathIn(parent, child)`: `child` yo'l `parent` ichida joylashgan yoki `parent` bilan bir xil ekanligini tekshiradi.
- `dirClean(dir)`: Katalogni rekursiv o'chirib, undan so'ng bo'sh katalogni qayta yaratadi.
- `fileCopy(src, dst)`: Maqsad ota-katalogini yaratib, faylni nusxalaydi.
- `sha(input, len = 12, enc = 'base64url')`: Qisqartirilgan SHA-256 xulosasini hisoblaydi.
- `csvSplit(li = [])`: Vergul bilan ajratilgan parametrlar ro'yxatini ajratadi, takrorlanish va bo'sh qiymatlarni olib tashlaydi.
- `pkgVerRead(dir, fallback = '0.1.0')`: Maqsad katalogdagi `package.json` fayldagi versiya raqamini o'qiydi.

`@webc.site/compile/escape.js` modulidan import qilinadi: `attrEsc(val)`, `htmlEsc(val)` va `xmlEsc(val)` — mos ravishda atribut qiymati, HTML matni va XML matni uchun escape qilish. Uchala ham `&`, `<`, `>` va `"` ni escape qiladi; so'ng ikkisida mos ravishda yoki tirnoq `&#39;` va `&apos;` ga o'zgartiriladi.

`@webc.site/compile/type.js` moduli tip turini aniqlovchi funksiya `isStr(val)`, `isArr(val)`, `isBuf(val)` va `isObj(val)` ni import qiling. Ular asosiy tiplarni konstruktor orqali aniqlaydi, `typeof` yoki turli realm'lar orasidagi tekshiruvdan foydalanmaydi.

### Skanerlash va AST asboblari

`@webc.site/compile/scan.js` modulidan import qilinadi:

- dirSubList(dir) — dot bilan boshlanadigan elementlarni hisobga olmay, dir ichidagi subkataloqlar nomlarini ro‘yxatini qaytaradi.
- walkFiles(dir, skip_name = '') — dir ichidagi barcha fayllar yo‘llarini rekursiv ravishda qaytaradi; yuqori darajadagi skip_name nomli elementni tashlab ketish mumkin.
- compScan(ui_root) — `_.js` yoki `_.styl` o‘z ichiga olgan komponent kataloqlarini skanerlaydi va `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }` ro‘yxatini qaytaradi.
- langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null) — komponentlar va qo‘shimcha kataloglardagi til kodlarini birlashtirib, tartiblangan va takrorlardan xoli ro‘yxatni qaytaradi. comp_li orqali avvalgi compScan natijalaridan foydalanish mumkin.

@webc.site/compile/ast.js dan import qilish:

- jsParse(code, file_path = 'input.js', range = false) — oxc yordamida ESM ni tahlil qiladi, dastur AST sini qaytaradi; sintaksis xatosi yuz bersa, `[ERR_MACRO_ARG, file_path, message]` ni tashlaydi.
- astVisit(program, handlers) — oxc `Visitor` yordamida AST ni aylanib chiqadi; handlers tugun turlarini kalit sifatida qabul qiladi.

### compileNt

@webc.site/compile/nt.js dan compileNt va checkNt ni import qilish. Kataloqlar ro‘yxati birinchi argument sifatida beriladi. Har bir chaqiruv konfiguratsiyani mustaqil o‘qiydi, shu sababli parallel kompilyatsiya qilish mumkin.

await compileNt(dir_li, options) — belgilangan kataloglardagi `i18n/<til>/_.nt` kirishlarini skanerlaydi va ularni [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) hamda [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) orqali til paketlariga kompilyatsiya qiladi:

- options ni tashlab ketish mumkin. cwd default ravishda joriy ish katalogini oladi, from_lang default `zh`, mode `prod`, suffix esa `.js` bo‘ladi.
- `accept(dir)` katalogga kirishdan oldin uni skanerlash kerakligini hal qiladi. `dict_map` uzatilsa, tahlil qilingan lug'atlar katalog bo'yicha saqlanib, bir xil qurilish jarayonida qayta foydalanilishi mumkin. Sayt resurslarni yakuniy baytlar asosida nomlaydi; `suffix: null` ni belgilash orqali oraliq fayl nomining hashini hisoblashdan voz kechiladi.
- Default ravishda namoyishlar tashlab ketiladi. include_demo: true yordamida namoyishlarni kiritish yoki demo_only: true orqali faqat namoyishlarni kompilyatsiya qilish mumkin. Faqat namoyishlar kompilyatsiya qilinganda namoyish lug‘atining mavjud emasligiga ruxsat etiladi; bunday holatda bo‘sh ro‘yxat va resurslar ro‘yxati qaytariladi. Boshqa rejimlarda manba lug‘at topilmasa, xato chiqadi.
- ESM modullarini chiqaradi, zarur bo‘lsa HTML ni avtomatik eskap qiladi. Har bir manifest elementida komponent raqami id, kalit nomlaridan indekslarga xaritalash keys va tillar ro‘yxati lang_li mavjud. Lug‘at barcha manba tillaridagi kalitlarni saqlab qoladi va ular manba fayllar ketma-ketligi bo‘yicha tartiblanadi.
- dev rejimi komponentlar bo‘yicha kalit nomlari obyektlarini chiqaradi va issiq yangilash paytida kirishlarni qo‘shish hamda qayta tartiblashni qo‘llab-quvvatlaydi. comp esa mustaqil komponentlar va onlayn namoyishlar uchun indeks bo‘yicha o‘qiladigan massivni chiqaradi. Ikkalasining ham fayl yo‘li `<comp_key>/<lang>.js` bo‘ladi.
- prod rejimi tillar bo‘yicha asosiy komponent massivlarini jamlaydi va SHA-256 ning dastlabki 12 belgisining base64url kodlashini fayl nomi sifatida ishlatadi. Yetishmayotgan kirishlar manba til orqali avtomatik to‘ldiriladi va `diag_li` ga yoziladi.
- `{ manifest, asset_li, diag_li }` ni qaytaradi

### checkNt

await checkNt(dir_li, cwd, from_lang) — komponentlar va namoyish lug‘atlarini tekshiradi. Ish katalogi ko‘rsatilmaganda joriy katalog ishlatiladi. Manba til ko‘rsatilmaganda barcha tillar tekshiriladi, til belgilanganda esa faqat shu til tekshiriladi.

- Har bir til katalogida maksimal bitta `_.nt` fayl mavjudligi majburlanadi, kalit nomlar identifikator meʼyoriga mos kelishi va qiymatlar faqat qator yoki qator massivi boʻlishi shart etiladi, hamda [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) oʻzgaruvchi slottlari toʻgʻriligi tekshiriladi

### Qaramliklarni skanerlash va tekshirish

`@webc.site/compile/dep_li.js` dan import qiling:

- `specScan(code, file_path)` nisbiy yo'l, to'liq modul nomi, eksport mavjudligi va standart eksport mavjudligini qaytaradi; statik importlarni, qayta eksportlarni, shuningdek, odatdagi satr yoki interpolyatsiyasiz shablon orqali amalga oshirilgan dinamik importlarni aniqlaydi.
- `importScan(code, file_path = 'input.js')`: statik `import` va literal dinamik `import()` operatorlarini tahlil qilib `{ rel_li, pkg_li }` ni qaytaradi; takrorlanmalarni avtomatik tozalaydi hamda `node:` va `bun:` ichki protokollarni filtrlaydi

`@webc.site/compile/source.js` dan `depGraph` va `depWalk` ni import qiling.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` mahalliy va tashqi komponentlarning ildiz kataloglarini roʻyxatlaydi. `alias_root` — `@webc.site/ui/` koʻrsatadigan katalog. Simvolik havolalar loyiha ichidagi mantiqiy yoʻlni saqlab qoladi.
- `scan(file)` har bir qurishda bir xil faylni faqat bir marta tahlil qiladi, havolalar va eksport maʼlumotlarini saqlab qoladi, sintaksis daraxtini esa ozod qiladi. `expand(spec, follow)` virtual modullar va framework aliaslariga mos fayllarni qoʻshishi mumkin.
- `dependencies(dir, demo = false, entry_li = [])` katalogni va qoʻshimcha kirish nuqtalarini skanerlab, komponent kataloglaridan oraliq yoʻllarga xaritalashni qaytaradi. Standart holatda namoyish kataloglari tashlab ketiladi, ammo ochiqcha import qilingan namoyish fayllari baribir tekshiruvga kiritiladi.
- `depWalk` har safar yangi katalogga yetib kelganda `check(dir, chain)` ni chaqiradi. Natijalar bogʻliqlik boʻyicha oldinda turuvchilar birinchi boʻladigan tartibda joylashtiriladi. Skanerlash statik importlarni, qayta eksportlarni, dinamik importlarni, resurs manzillarini, uslub va shablon ulanishlarini qamrab oladi. Literal boʻlmagan dinamik importlar runtime vaqtda yuklanishini ochiqcha belgilashi kerak.

### SVG resurslari vositalari

- @webc.site/compile/svgDataUrl.js default ravishda svgDataUrl(source) funksiyasini eksport qiladi: oddiy SVG lardagi bo‘shliqlar va tirnoqlarni siqib, CSS ga to‘g‘ridan-to‘g‘ri yozish mumkin bo‘lgan `data:image/svg+xml,` manzilini qaytaradi. Matn, CDATA yoki aralash tirnoqlar mavjud bo‘lsa, asl tuzilish saqlanib qoladi.
- @webc.site/compile/svgShare.js default ravishda svgShare(css_map, share) funksiyasini eksport qiladi: css_map resurs kalitlaridan CSS matnlariga xaritalashdir; share(hash, definition, owner_set) esa ulashilgan SVG ta’rifining hash qiymati, `--w_<hash>` o‘zgaruvchi ta’rifi va tegishli resurs kalitlari to‘plamini qabul qiladi. Bir resurs takroran ishlatilsa, ta’rif uning o‘z CSS da qoladi; bir nechta resursda umumiy bo‘lgan ta’riflar esa callback orqali ishlov beriladi. Funksiya css_map ni joyida o‘zgartiradi.

### Xato kodlari va doimiylar

`@webc.site/compile/const.js` dan import qilinadi:

- Raqamli xato kodlari: `ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- Rejim doimiy qiymatlari: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`
