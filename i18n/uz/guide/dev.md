# Komponenta ishlab chiqish jarayoni

To'rt qavatli qayta ishlatiladigan komponenta arxitekturasi va ishlab chiqish yopiq sikli.

## 1. Qavatlash va umumiy koddan foydalanish

- Platforma primitivlari qatlami [pkg/](../../../pkg/): kompilyator, ish vaqti primitivlari va qurish vositalarini saqlaydi; vizual mavzu yoki biznes logikasini yozmaydi
- Sof JS vositalari qatlami（`ui/<name>/`，kichik camelCase nomlanishi, masalan [dom](../../../ui/dom/)、[key](../../../ui/key/)、[lazyMount](../../../ui/lazyMount/)、[link](../../../ui/link/)、[outTap](../../../ui/outTap/)、[router](../../../ui/router/)、[rx](../../../ui/rx/)、[scrollHide](../../../ui/scrollHide/)、[scrollSpy](../../../ui/scrollSpy/)、[store](../../../ui/store/)）：komponentlar o'rtasida qayta ishlatiladigan sof JS xatti-harakatlari va vosita logikasini saqlaydi; `_.styl` va `demo/`ni o'z ichiga olmaydi, `webc add` va CDN orqali yagona fayl import qilishda birinchi darajali modul sifatida ishtirok etadi; namoyish saytida maqsadiga ko'ra «Sof skriptlar» yoki «So'rovlar va marshrutlar» kabi toifalarga ajratiladi
- Asosiy uslub komponentlari qatlami (`style` sinfi, katta qo'tor nomlari): masalan, [Lg](../../../ui/Lg/) (dizayn tokenlari va shisha material), [Bg](../../../ui/Bg/) (uzluksiz kanvas foni), [Btn](../../../ui/Btn/) (birlik tugma tizimi), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); `_.js` da hech qanday JS eksporti yo'q, u faqat o'z `_.styl` fayli va asosiy uslub komponentlarining yon ta'sir importini bajaradi
- Interaktivlik va kontent komponentalari qavati（`ui` sinfi, kamel kasl nomlash）: asosiy uslub komponentalari va sof JS vosita modullaridan foydalanadi, sof funksiya mount interfeysini eksport qiladi hamda unmount handle yoki boshqaruv to'plamini qaytaradi（kattaroq handle kortezhida `unmount` oxiriga joylashtiriladi, 4 yoki undan ortiq element bo'lsa, nomlangan ob'ekt qaytariladi）
- Namoyish sayti yig'ish qavati [site/](../../../site/): sahifa konfiguratsiyasi [site.nt](../../../site/site.nt), Pug karakasi va kirish skriptini saqlaydi; umumiy interaktivlik, primitivlar va maket butunlay `ui/` yoki `pkg/`ga pasga tushiriladi
- Ulanishli namoyish layouti [ui/_demo/](../../../ui/_demo/)：`_` prefiksi bilan boshlanadigan katalog komponentlarning `demo/` qismida qayta ishlatiladigan misol ma'lumotlarini yaratish funksiyalari va umumiy layout uslublarini（masalan `.DemoRow`、`.DemoCol`、`.DemoMsg`）saqlaydi; kompilyatsiya va tarqatish jarayonida pastki chiziq prefiksi bilan boshlanadigan kataloglar avtomatik ravishda e'tiborga olinmaydi

## 2. Karakas vositasi va kataloglar rejalashtirishi

- Yangi yaratishdan oldin [ui/](../../../ui/)da mavjud komponentalar va [Komponentalar indeksi](../README.md#内置组件)ni ko'rib chiqing; qayta ishlatish mumkin bo'lgan asosiy imkoniyatlarni avval qayta ishlatish yoki kengaytirish lozim.
- Скелет [компонент гуруҳини](../../../site/compGroup.js) автоматик янгилайди. Кичик камонли асбоблар `cat_js` га, катта камонли компонентлар эса `cat_ui` га киритилади; шунингдек, мавжуд гуруҳни `--cat` орқали белгилаш мумкин. Репозиторийнинг илдиз каталогида `bun new motionCurve` буюруғини ижро этиб, кичик камонли соф скрипт компонентини яратинг. Скелет фақат `_.js` ва `i18n/zh/README.md` файлларини яратади. Мисол функцияни алмаштириб, мустақил импорт ва амалдаги чақирувчи томонни алоҳида текширинг. [ease](../../../ui/ease/) ва [textSegment](../../../ui/textSegment/) намуналаридан фойдаланиш мумкин.
- Stil va demonstratsiyaga ega komponentlar uchun katta humpali nomlash qo'llanadi, to'liq katalog generatsiya qilish uchun quyidagi buyruqni ishga tushiring.

```sh
bun new Alert
```

- Katalog tuzilishi qoidalari:
  - `ui/<Comp>/_.js`: komponentaning asosiy kirish nuqtasi
  - `ui/<Comp>/_.styl`: komponenta uslublari
  - `ui/<Comp>/demo/`: mustaqil oldindan ko'rish kirish nuqtasi va `demo/i18n/zh/_.nt` demo matnlari（`dl`/`pub` va `add` avtomatik e'tiborga olinmaydi）
  - `ui/<Comp>/i18n/zh/_.nt`: komponentaning xitoycha matnlari（faqat komponenta o'zida ishlatiladigan matnlar saqlanadi）
  - `ui/<Comp>/i18n/zh/README.md`: komponentaning xitoycha tushuntirish hujjati
  - `ui/<Comp>/svg/`: komponentaga maxsus SVG ikonkalar（zaruratsiga qarab yaratiladi）

## 3. Komponenta logikasini yozish（`ui/<Comp>/_.js`）

- Ishlab chiqishdan oldin [JS kodlash qoidalari](../../../skill/js.md)ni o'qing（sof funksiyalarda `class` yo'q, strelka funksiyalar, `const` deklaratsiyalari birlashtiriladi, ro'yxat o'zgaruvchilari `_li` bilan tugaydi, izohlar ingliz tilida yoziladi）.
- Tugunlar, so'rovlar va tozalash uchun barcha primitivlar [dom](../../../ui/dom/) (`../dom/_.js`) dan import qilinadi:
  - Konteynerlar va teglar: `$div`、`$b`、`$btn`、`$span`、`$a`、`$img`、`$scroll`、`$new`
  - Amallar va so‘rovlar: `$txt`、`$cls`、`$join`、`$toggle`、`$attr`、`$get`、`$has`、`$find`、`$style`、`$add`、`$ins`、`$rm`、`$clear`
  - Voqealar va bekor qilish: `$on`、`$esc`、`$root`、`$un` (bir nechta bekor qilish funksiyalarini birlashtirib, idempotent tozalashni ta’minlaydi)、`$unPush` (faqat funksiya turidagi ixtiyoriy bekor qilish gantllarini to‘playdi)
- `document.createElement`ni to'g'ridan-to'g'ri chaqirish taqiqlanadi; dinamik ro'yxat bolalar tugunlarini tozalash yoki almashtirishda `$rm` yoki `$clear`dan foydalaning, `.textContent = ''`ga tayanmang, brauzer va sarvarsiz test muhitida xatti-harakatlar bir xil bo'lishini ta'minlang.
- Komponenta biznes so'rovlarini to'g'ridan-to'g'ri yuborishga ruxsat berilmaydi. Majburiy interfeyslar pozitsiya bo'yicha `init(load, submit)` ga o'tkaziladi, xuddi shu ixtiyoriy funksiyaning callbacklari pozitsiya bo'yicha `setXxx(a, b, c)` ga bir martadan o'tkaziladi, butun guruh ro'yxatdan o'tkaziladi va bekor qilinadi. Demo lokal ma'lumotlarni taqdim etadi, rasmiy saytlar so'rov callbacklarini o'zlarida kiritadilar. To'liq misol [Komponenta dasturlash qo'llanmasi](../../../skill/webc.md) da.
- Tashqi ro'yxat yoki belgilarni qabul qiladigan komponentlar `(lang) => ...` yuklovchisini qo'llab-quvvatlashi yoki `init(title, item_li)` kabi joyida yangilash handler'ini taqdim etishi kerak; mustaqil holat `setActive` orqali yangilanadi, til almashtirilganda sahifa yangilanmasdan o'zgarishlar sinxron ravishda amalga oshiriladi va foydalanuvchi interaktiv holati saqlanib qoladi（batafsil ma'lumot uchun [Ko'p tillilik va hujjatlashtirish me'yorlari](./i18n.md) ga qarang）.
- Komponentalararo bog'liqliklarni to'g'ridan-to'g'ri nisbiy yo'l orqali import qiling（masalan `import '../Btn/_.js'` yoki `import scrollHide from '../scrollHide/_.js'`）, [dl.js](../../../pkg/cli/src/cmd/dl.js) va `webc add` uzilmas bog'liqliklarni avtomatik tahlil qilib o'tkazadi.

## 4. Uslublar va ikonkalarni yozish（`ui/<Comp>/_.styl`）

- [Uslublar va uzluksiz dizayn qoidalari](./styl.md)ga amal qiling, avval `Lg` o'zgaruvchi tokenlari va `Btn`/`Badge` sinf nomlaridan foydalanishni afzal ko'ring, komponentalararo `@import` taqiqlanadi.

## 5. Mustaqil demo va hujjatlar yozish

- Demo qoidalari [Demo va xato izlash qo'llanmasi](./demo.md)da, matnlar va README qoidalari [Ko'p tillilik va hujjatlash qoidalari](./i18n.md)da keltirilgan.

## 6. Testlash va vizual qabul qilish

1. Yangi komponentlar uchun birlamchi testlarni [ui.component.test.js](../../../test/ui.component.test.js) ga toʻldiring; `ui/` katalogiga qoʻshish/olib tashlash yoki komponentlararo bogʻliqlik oʻzgarishlari boʻlganda [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js) va [cli.test.js](../../../test/cli.test.js) fayllarini mos ravishda yangilang.
2. `bun test` buyrug'ini ishga tushirib, komponentlar harakatini, ikki bosqichli yig'ishni (`dl` -> `pub`), `add` orqali bog'liqliklarni o'rnatishni va namoyish sayti yig'ishini tekshiring.
3. `bun dev <Comp>` va `bun dev` buyruqlarini bajaring, brauzerda `http://127.0.0.1:3000` manzilini ochib, desktop (`1280x800`) va mobil (`390x844`) variantlarni tekshiring.

## 7. Ko'rib chiqish va ko'p tilli tarjima

- [JS kodi me'yorlari](../../../skill/js.md) va [Uslub va uzluksiz dizayn me'yorlari](./styl.md) asosida takroriy kodlar va klass nomlari to'qnashuvlarini ko'rib chiqing.
- Xitoy tilidagi hujjatlar va ma'lumotnomalar yakuniy holatga keltirilgandan so'ng, `bun run tran` buyrug'ini ishga tushirib, qolgan tillar uchun versiyalarni sinxron yarating.
