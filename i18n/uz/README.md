# WebC · Veb-komponentlar ramkasi

Minimal, ramkasiz funksional veb-komponentlar tizimi va ko'p tilli statik saytlarni yaratish dasturlash zanjiri.

Har bir modul mustaqil katalogda manba kod, uslublar, ko'p tilli atamalar va ko'rish kirish nuqtasini saqlaydi; u nol npm bog'liqlikga ega, bevosita yuklab olib o'zgartirilishi yoki onlayn manzil orqali import qilingani mumkin bo'lgan tabiiy ESM mahsulotlari sifatida yig'ish mumkin.

[oxc-parser](https://www.npmjs.com/package/oxc-parser) asosida `$i18n` chaqiruvlarni kompilyatsiya davrida qayta yozadi: ishlab chiqishda kalit nomi bo'yicha atamani olib keladi, chiqarishda indeks bo'yicha oladi, tilni almashtirganda interfeys matnini joyida yangilanadi.

## Tez boshlash

Global komanda qatori asbobini o'rnatish (avval [Bun](https://bun.sh/) o'rnatilishi kerak):

```sh
bun i -g @webc.site/cli
```

Saytni boshlash, komponent yaratish, mahalliy ko'rish, zaruratga qarab umumiy komponentlarni import qilish va statik saytni yig'ish:

```sh
# Ish maydoni katalogida yangi sayt yaratish (webc va skill bir vaqtda klonlash/yangilash hamda avtomatik yumshoq havola yaratish)
webc init my-site

# Yangi komponent scaffold yaratish
webc new Alert

# Ko'rsatish sayti yoki yagona komponent ko'rishini ishga tushirish (http://127.0.0.1:3000 manziliga kirish)
webc dev
webc dev Copy

# Umumiy komponentlar va ularning bog'liqliklarini ext/webc ga yuklab olish (package.json o'zgartirilmaydi)
webc add Copy Toast

# Ikki bosqichda mustaqil komponent paketini yig'ish (dist/dl — manba kodni yuklab olish, dist/pub — onlayn import va npm paketi)
webc dl
webc pub

# Statik saytni yig'ish va ko'rish
webc site --preview
```

Ikkinchi bosqichdagi yig'ilish mahsulotlarini brauzerda yoki old qism kodida bevosita import qilish ham mumkin (chek uslub komponentlari faqat yan ta'sir import sifatida kiriladi):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

WebC manba kod omborida ishlaganda:

```sh
bun i
bun dev
bun test
```

## Hujjatlar bo'yicha navigatsiya

Tez boshlash:

- [Sayt yaratish va ishlab chiqish](./start/init.md): asboblarni o'rnatish, saytni boshlash, kataloglar mas'uliyati va mahalliy ishlab chiqish buyruqlari
- [Sayt sozlamalari va hujjatlar tuzilishi](./start/site.md): `site.nt` yo'naltirish, `index.nt` va `name.md` guruhlash hamda shablon qoplamasi
- [Komponentlarni qayta ishlatish va yumshoq havola boshqaruvi](./start/add.md): `webc add` orqali umumiy komponentlar va uzuvchi bog'liqliklarni yumshoq havola bilan qayta ishlata olish

Komponent ishlab chiqish:

- [Komponent ishlab chiqish jarayoni](./guide/dev.md): to'rt qatlamli qayta ishlatish arxitekturası, skafolding yaratish, mantiq yozish va qabul qilish jarayoni
- [Uslublar va bevosita dizayn me'yorlari](./guide/styl.md): `Lg`/`Bg`/`Btn` asosiy tizimi, sinf nomlari to'qnashuvini oldini olish va suyuq shisha me'yorlari
- [Namoyish yozish va sozlash qo'llanmasi](./guide/demo.md): nol backend ko'rish, zaruratga qarab ko'p tillilik, issiq yangilanish va brauzer qabul ro'yxati
- [Kompilyatsiya davridagi ko'p tilli va hujjat me'yorlari](./guide/i18n.md): atama formati, `$i18n` makrosi, dinamik ma'lumotlar manbalarini yangilash va `webc tran` avtomat tarjima
- [Komponentlar sahifasi](../../ui/): barcha chop etilgan modullar va jonli interaktiv namoyishlarni ko'rish

Yig'ish va hamkorlik:

- [Komponent ikki bosqichli tarqatish va onlayn import](./ship/pack.md): `webc dl`, `webc pub`, onlayn URL import va mustaqil atamalar kompilyatsiyasi
- [Statik sayt yig'ish va joylashtirish](./ship/deploy.md): `page`, `s3`, `app` — uch xil rejim, indeks yaratish va yuborishdagi eshik
- [Sun'iy intellekt hamkorligi va Skill me'yorlari](./ship/skill.md): `webc.skill` avtomatik ulanish, me'yorlar ro'yxati va hamkorlik sikli

## Paket tuzilishi va kataloglar

- [@webc.site/3d](../../pkg/3d/): WGSL shader siqish asbobi, Rspack yuklashchi va WebGPU tekshirish asboblari, batafsil ma'lumot uchun [3D asboblari hujjati](../../pkg/3d/i18n/zh/README.md)ga qarang
- [@webc.site/cli](../../pkg/cli/): skafolding, sozlash, tarjima, ikki bosqichli tarqatish, komponent yuklab olish va sayt yaratish komanda qatori, batafsil ma'lumot uchun [Komanda qatori hujjati](../../pkg/cli/i18n/zh/README.md)ga qarang
- [@webc.site/compile](../../pkg/compile/): `$i18n` sintaksis daraxti kompilyatori, bog'liqliklar skanerlashi va `.nt` til paketini tekshiruvchi
- [@webc.site/pugc](../../pkg/pugc/): Pug izomorf shablon kompilyatori, server tomonidagi HTML va brauzer tomonidagi inkremental DOM modullarini hosil qiladi
- [@webc.site/rsbuild](../../pkg/rsbuild/): Stylus tekshiruv, bootstrap generator va `$i18n` kompilyatsiya konversiyasini birlashtirgan [Rsbuild](https://rsbuild.dev/) ilovasi
- [@webc.site/site](../../pkg/site/): Pug va Markdown asosidagi statik sayt va ko'p tilli qisman paketlash dvigateli, batafsil ma'lumot uchun [Sayt yig'ish interfeysi](../../pkg/site/i18n/zh/README.md)ga qarang

Kataloglar mas'uliyati:

- `ui/<modul_ismi>/`: barcha mustaqil ravishda havola qilingan va yuklab olinadigan birinchi darajali modullar, to'liq JS asboblari (kichik tumshoq nomlash), asosiy uslublar (katta tumshoq to'liq uslub yan ta'sir kirish nuqtasi) va interaktiv/tipografik/3D komponentlar (katta tumshoq, `demo/` va `i18n/<til>/` ichida) ga bo'linadi. To'liq ro'yxatni [Komponentlar sahifasi](../../ui/)da ko'ring.
- `site/`: ko'rsatish sayti yig'ish qatlami, [site.nt](../../site/site.nt) va Pug shablonlari asosida butun sayt skeleti va interaktiv orollarini joylashtiradi.

## Sun'iy intellekt uchun Skill me'yorlari

Ulanishli me'yoriy ombor `webc.skill` dasturlash agentlari uchun mo'ljallangan soliq qoidalarni o'z ichiga oladi; `webc init my-site` buyrug'ini bajarish yoki quyimki saytda `bun i` komandasini ishga tushirish (`webc hook install`ni qo'zg'atadi) yuqori katalogdagi `../webc` va `../skill`ni bir vaqtda klonlaydi/yangilaydi hamda nisbiy yumshoq havolalarni avtomatik yaratadi. To'liq me'yorlar ro'yxati va hamkorlik jarayoni [Sun'iy intellekt bilan hamkorlik va Skill me'yorlari](./ship/skill.md) hujjatida bayon etilgan; ishlab chiqishni boshlashdan oldin [Ichki komponentlar bo'yicha tezkor qo'llanma](../../skill/ls.md)ni bevosita ko'rib chiqish mumkin.

## Testlash va tasdiqlash

Ombor ildiz katalogida `bun test` va `bun run check` ni ishga tushiring: `$i18n` kompilyatsiya davridagi qayta yozish, bog'liqliklar chegarasini ajratish, sarorsiz komponentlar ish vaqti, Markdown/MathML tahlilchisi, ikki bosqichli tarqatish yig'ish va statik sayt yig'ish qamrab olinadi. Tarjima va joylashtirish bo'yicha batafsil ma'lumot [Kompilyatsiya davridagi ko'p tilli va hujjat me'yorlari](./guide/i18n.md), [Statik sayt yig'ish va joylashtirish](./ship/deploy.md) va [Komanda qatori hujjati](../../pkg/cli/i18n/zh/README.md)da keltirilgan.
