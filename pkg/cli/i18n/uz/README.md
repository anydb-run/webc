# @webc.site/cli

`webc` buyruq qatori asbobi; komponent iskeletini generatsiya qilish, issiq yangilanish debug'i, ikki bosqichli mustaqil Web komponentlarini qurish, npm'siz komponentlarni yuklab olish va o'rnatish, ko'p tilli tarjima kompilyatsiyasi hamda Web va Lynx uchun ishlab chiqarish paketlashuvini amalga oshiradi.

Har bir bo'buyruq shu yo'l bo'yicha modul sifatida eksport qilinadi va Node yoki Bun skriptlarida dasturlash usuli bilan chaqirilishi mumkin.

## O'rnatish

Global buyruq qatori asbobini o'rnatish (avval [Bun](https://bun.sh/) o'rnatilishi shart):

```sh
bun i -g @webc.site/cli
```

## Ishlatish

Yakka komponent yoki to'liq demonstratsiya saytini yaratish va ko'rish:

```sh
# ui/Alert ostida komponent, stillar, tarjima yozuvlari va ko'rish shablonini generatsiya qilish
webc new Alert

# To'liq kutubxona demonstratsiya sayti uchun ishlab chiqish serverini ishga tushirish
webc dev

# Yakka komponent debug serverini Lynx bundle xizmati va desktop konteyner bilan birga ishga tushirish
webc dev Copy --lynx --desktop
```

Ikki bosqichda npm'siz mustaqil komponentlarni qurish va maqsad katalogga yuklab olish:

```sh
# 1-bosqich: ui/ ni o'qiladigan, nisbiy yo'lli, npm'dan mustaqil yuklab olinadigan komponentlarga (dist/dl) kompilyatsiya qilish
webc dl

# 2-bosqich: dist/dl dan CDN/npm uchun chop etilishiga mo'ljallangan siqilgan va onlayn URL import qobiliyatiga ega mahsulotlarni (dist/pub) generatsiya qilish
webc pub

# Standart npm CDN dan Copy va uning bog‘liq komponentlarini src/ui ga yuklab oling (package.json ni o‘zgartirmay)
webc add Copy

# Kerak bo‘lsa, faqat belgilangan tilni yuklab oling, manba yoki chiqarish katalogini o‘zgartiring
webc add I18n --lang zh,en -o public/ui --from https://example.com/c/Copy.js
```

Butun sayt yoki ikki tomonlama ilovani tarjima qilib, qurish:

```sh
# .nt sintaksisini tekshirish va @i18n.site/sdk orqali inkremental tarjima bajarish
webc tran

# faqat ikki tomonlama til paketlarini dist/i18n ga kompilyatsiya qilish
webc i18n --target all

# Tarjima paketlarini kompilyatsiya qilish hamda Web va Lynx uchun ishlab chiqarish mahsulotlarini yaratish
webc build --target all

# Mustaqil namoyish saytini qurish (sinfda /c/ onlayn komponentlar paketini eksport qilish), shu bilan birga lokal oldindan ko‘rish xizmatini ishga tushirish mumkin
webc site --preview
```

## Command satri parametrlari

### `new <name>`

Belgilangan komponent katalogida sof funksional komponent skeletini yaratish.

- <name>: Majburiy joylashuv parametri, komponent nomi
- --ui-dir: Komponentlar kutubxonasining ildiz katalogi, standart qiymati `ui`
- --from: Manba til kodi, standart qiymati `zh`

### `dev [comp]`

Bitta komponentni yoki butun namoyish saytini ishlab chiqish serverini ishga tushirish.

- `[comp]`：ixtiyoriy komponent nomi, kўrsatilmaganida butun sayt namoyish xizmati ishga tushiriladi
- `--ui-dir`：komponentlar kutubxonasining ildiz katalogi, standart — `ui`
- `--from`：manba til kodi, standart — `zh`
- `--port`：Web sozlash porti, standart — `3000`（Lynx xizmati `port + 1` dan foydalanadi）
- `--host`：tinglovchi xost manzili, standart — `127.0.0.1`
- `--lynx`：Lynx kompilyatsiya va ishlab chiqish serveri hamda `/_webc_reload` avtomatik yangilash kanalini bir vaqtda ishga tushiradi, standart — `false`
- `--desktop`: Lynx debug rejimini yoqish va `desktop/lynxtron` desktop debug mezonini ishga tushirish, standart `false`

### `dl`

Qurilish birinchi bosqichi: komponent katalogini o'qiladigan, npm bog'liqliklarsiz mustaqil ESM katalogiga kompilyatsiya qilish (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, umumiy runtime `_/` va `manifest.json`).

- `--ui-dir`: komponent kutubxonasining ildiz katalogi, standart `ui`
- `--from`: manba til kodi, standart `zh`
- `--out`: chiqish katalogi, standart `dist/dl`
- `--tran`: qurilishdan oldin `tran` inkremental tarjimalashni ishga tushirish, standart `false`

### `pub`

Ikkinchi qadam — qurish: faqat `dl` chiqish katalogini o‘qib, ildiz katalogida siqilgan `<Comp>.js` (ichki CSS, `svg/<hash>.js` fayllarini takrorlardan xoli qilib ajratish, har bir komponent uchun alohida `i18n/<Comp>/<lang>.js` kataloqlari) hamda `dl/` quyi kataloqlarini o‘z ichiga olgan ikki qatlamli tarqatish paketini hosil qilish.

- `--dl`：Биринчи қадамда натижалар каталогини яратиш, стандарт равишда `dist/dl`
- `--out`: paketni chiqarish uchun manzil, standart `dist/pub`
- `--name`：яратилган `package.json` paketining nomi, standart qiymati `@webc.site/ui`
- `--ver`：paket versiyasini belgilaydi, ko‘rsatilmaganda joriy ishchi katalogdagi `package.json` faylidan o‘qiladi yoki `0.1.0` qiymatiga qaytadi

### `add <comp..>`

Биринчи қадамдаги `dl` маҳсулотидан нолта npm компонентини ва уларнинг ўтказма қарамликларини мақсадли каталогга юклаб олинг, меҳмон `package.json` файлини ўзгартирманг, шунингдек, чиқариш каталогида маҳаллий қўлда ўзгартирилган файлларни ҳимоя қиладиган `cache.csv` файлини сақланг (маҳаллий ўзгартиш аниқланганда, табиий ҳолда ўтказиб юборилади ва устидан ёзилмайди).

- `<comp..>`: majburiy joylashuv parametri, komponent nomi (`Copy`), paketning cheklangan nomi (`@scope/pkg@ver/Comp`) yoki onlayn URLni qo‘llab-quvvatlaydi
- `--from`：компонент манбаси; npm пакет номи, маҳаллий каталог ёки масофавий HTTP манзилини қўллаб-қувватлайди, стандарт қиймати `@webc.site/ui`
- `-o, --out`：мақсадни ёзиш каталоги, стандарт равишда `src/ui`
- `--lang`: yuklab olinadigan tillar kodlari roʻyxatini belgilaydi (asosiy til doimo saqlanib qoladi; koʻrsatilmaganda mavjud boʻlgan barcha tillar yuklab olinadi)
- `--force`：маҳаллий қўлда ўзгартирилган файллар мавжуд бўлганда уларни мажбуран устига ёзиш, стандарт ҳолатда `false`

### `site`

E’lon qilish mumkin bo‘lgan statik komponentlar namoyish saytini qurish, har bir til uchun komponentlar ro‘yxatini JSON va Markdown formatidagi hujjatlar ko‘rinishida chiqarish, shuningdek, `/c/` katalogiga alohida e’lon qilingan paketni (jumladan `/c/dl/`ni) ulash.

- `--ui-dir`：компонентлар кутубхонасининг ildiz katalogi, standart `ui`
- `--site-dir`: sayt manbaviy kodi katalogi, standart qiymat — `site`
- `--from`: manba til kodi, standart qiymat — `zh`
- `--out`: chiqish katalogi, standart qiymat — `dist/site`
- `--suffix`: kontent xeshi asosidagi til paketi fayl nomining kengaytmasi, standart qiymat — `.js`
- `--s3`: ishlab chiqarish til paketlarini [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) orqali obyekt saqlash tizimiga yuklaydi, standart qiymat — `false`
- `--tran`: qurishdan oldin `tran` orqali qo'shimbosh ma'lumot tarjimasini bajaradi, standart qiymat — `false`
- `--preview`: qurishdan keyin mahalliy HTTP oldindan ko'rish xizmatini ishga tushiradi (SPA qaytishini ham o'z ichiga oladi), standart qiymat — `false`
- `--port`: mahalliy oldindan ko'rish porti, standart qiymat — `4173`
- `--host`: mahalliy oldindan ko'rish host manzili, standart qiymat — `127.0.0.1`

### `i18n`

Katalogdagi barcha komponent matnlarini skanerlab, ishlab chiqish holati uchun komponent modullari bo'yicha yoki ishlab chiqarish holati uchun kontent xeshlari asosida jamlanma til paketlarini kompilyatsiya qiladi.

- `--dir`: skanerlanadigan kataloglar massiv, standart qiymat — `['ui']`
- `--from`: qaytish uchun manba til kodi, standart qiymat — `zh`
- `--target`: kompilyatsiya maqsadi, `web`, `lynx` yoki `all` ni qo'llab-quvvatlaydi, standart qiymat — `web`
- `--mode`: kompilyatsiya rejimi, `prod` va `dev` ni qo'llab-quvvatlaydi, standart qiymat — `prod`
- `--suffix`: ishlab chiqarish paketi fayl nomining kengaytmasi; bo'sh qatramga o'rilganda shunchaki xeshli nom chiqariladi, standart qiymat — `.js`
- `--out`: mahalliy chiqish katalogi, standart qiymat — `dist/i18n`
- `--s3`: ishlab chiqarish til paketlarini obyekt saqlash tizimiga yuklaydi va qaytarilgan havolalarni `lang_map` ga yozadi, standart qiymat — `false`
- `--tran`: kompilyatsiyadan oldin `tran` orqali matnlarni tarjima qiladi, standart qiymat — `false`
- `--include-demo`: `demo` katalogidagi matnlarni qo'shish-qo'shmaslik, standart qiymat — `false`

### `tran`

Avval [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) yordamida bir qatlamli `.nt` sintaksisi va interpolatsiya o'zgaruvchilarini tekshiradi, so'ng [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) orqali matnlar hamda hujjatlarni tarjima qiladi.

- `--dir`: tarjima qilish kerak bo'lgan kataloglar massiv; bo'sh bo'lib, `i18n.nt` mavjud bo'lsa, konfiguratsiya fayli qoidalariga muvofiq bajariladi
- `-c, --conf`: vazifa konfiguratsiya fayli yo'lini belgilaydi
- `--from`: manba til kodi, standart qiymat — `zh`
- `-t, --to`: maqsad til kodlari massivini belgilaydi; vergul bilan ajratilgan yoki takroran uzatilgan qiymatlarni qo'llab-quvvatlaydi
- `--api-conf`: model interfeysi konfiguratsiya fayli yo'li (standartda `I18N_API_CONF` yoki tizim konfiguratsiyasi katalogidagi `i18n.site/api.nt` o'qiladi)
- `-j, --jobs`: global tarjima bir vaqtda bajarilishlari sonining yuqori chegarasi
- `--theirs`: Git to'qnashuv belgilari mavjud bo'lsa, birlashtirilgan tomonni ustun qo'yadi, standart qiymat — `false`
- `--purge`: maqsad katalogdagi tarjima keshini tozalab chiqadi; tarjima interfeysiga so'rov yubormaydi, standart qiymat — `false`
- `--check`: tarjimadan oldin `.nt` strukturasi tekshiruvi bajariladi; `--no-check` yordamida o'tkazib yuborish mumkin, standart qiymat — `true`
- `--plain`: tarjima jarayoni chiqishini majburiy ravishda qatorma-qator ko'rsatadi; standartda terminalda progress paneli avtomatik yangilanadi, standart qiymat — `false`
- `--quiet`: tarjima jarayonining real vaqtdagi chiqishini o'chiradi, standart qiymat — `false`
- `--retry`：ayrim fayllar muvaffaqiyatsiz bo‘lganda avtomatik qayta yuborish soni, standart qiymat `3`

### `build`

Ishlab chiqarish til paketlarini kompilyatsiya qiladi, `$i18n` abstrakt sintaksis daraxti almashtirishini bajaradi va Rsbuild yordamida ikki tomonlama qurishni amalga oshiradi.

- `--entry`: kirish fayli yo'li; ko'rsatilmaganda, birinchi komponent ichidagi `demo/_.js` yoki `_.js` fayli avtomatik qidiriladi
- `--dir`: matnlarni skanerlash kataloglari massiv, standart qiymat — `['ui']`
- `--from`: manba til kodi, standart qiymat — `zh`
- `--target`: qurish maqsadi, `web`, `lynx` yoki `all` ni qo'llab-quvvatlaydi, standart qiymat — `web`
- `--suffix`: ishlab chiqarish til paketi kengaytmasi, standart qiymat — `.js`
- `--out`: chiqish ildiz katalogi, standart qiymat — `dist`
- `--s3`: til paketlarini obyekt saqlash tizimiga yuklaydi va onlayn URL'larni kirish konfiguratsiyasiga kiritadi, standart qiymat — `false`
- `--tran`: qurishdan oldin `tran` avtomatik bajariladi, standart qiymat — `false`
- `--desktop`: Lynx natijalarini ham sinxron ravishda quradi va `main.lynx.bundle` faylini `desktop/lynxtron` ga nusxalaydi, standart qiymat — `false`

## Konfiguratsiya fayllari

### Tarjima vazifasi konfiguratsiyasi `i18n.nt`

`webc tran` bajarilganda va `--dir` belgilanmaganida, ish katalogida `i18n.nt` qidiriladi:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: skanerlanadigan `i18n` katalogi yo'li yoki shablon
- `from`: manba til kodi
- `to`: maqsad til kodlari ro'yxati; ko'rsatilmaganda, qo'llab-quvvatlanadigan barcha tillarga tarjima qilinadi

Model interfeysi konfiguratsiyasi `api.nt`, terminlar lug'ati `i18n.term.nt` va tarjima kesh mexanizmi [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) tomonidan birlashtirilgan holda boshqariladi.

### Obyekt saqlash tizimiga yuklash uchun atrof-muhit o'zgaruvchilari

`--s3` yoqilganda, til paketlari [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) yordamida kontent xeshi asosida yuklanadi; `--suffix` kengaytmali obyekt yoki kengaytmasiz obyekt yozilishini belgilaydi.
