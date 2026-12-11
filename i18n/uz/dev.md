# Komponenta ishlab chiqish jarayoni

To'rt qavatli qayta ishlatiladigan komponenta arxitekturasi va ishlab chiqish yopiq sikli.

## 1. Qavatlash va umumiy koddan foydalanish

- Platforma primitivlari qavati [pkg/](../../pkg/): DOM primitivlari, reaktivlik, kompilyator va build vositalarini saqlaydi; vizual tema yoki biznes logikasi yozilmaydi
- Sof JS vositalar qavati（`ui/<name>/`，kichik kamel kasl nomlash, masalan [key](../../ui/key/)、[lazyMount](../../ui/lazyMount/)、[link](../../ui/link/)、[outTap](../../ui/outTap/)、[pjax](../../ui/pjax/)、[rx](../../ui/rx/)、[scrollHide](../../ui/scrollHide/)、[scrollSpy](../../ui/scrollSpy/)、[store](../../ui/store/)）：komponentalararo qayta ishlatiladigan sof JS xatti-harakatlar va vosita logikasini saqlaydi; `_.styl` va `demo/` o'z ichiga olmaydi, birinchi darajali modul sifatiida `webc add`ga qo'shish, CDN orqali yagona fayl import qilish hamda namoyish saytidagi «Sof JS vositalari» toifasida ko'rsatish mumkin
- Asosiy uslub komponentlari qatlami (`style` sinfi, katta qo'tor nomlari): masalan, [Lg](../../ui/Lg/) (dizayn tokenlari va shisha material), [Bg](../../ui/Bg/) (uzluksiz kanvas foni), [Btn](../../ui/Btn/) (birlik tugma tizimi), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` da hech qanday JS eksporti yo'q, u faqat o'z `_.styl` fayli va asosiy uslub komponentlarining yon ta'sir importini bajaradi
- Interaktivlik va kontent komponentalari qavati（`ui` sinfi, kamel kasl nomlash）: asosiy uslub komponentalari va sof JS vosita modullaridan foydalanadi, sof funksiya mount interfeysini eksport qiladi hamda unmount handle yoki boshqaruv to'plamini qaytaradi（kattaroq handle kortezhida `unmount` oxiriga joylashtiriladi, 4 yoki undan ortiq element bo'lsa, nomlangan ob'ekt qaytariladi）
- Namoyish sayti yig'ish qavati [site/](../../site/): sahifa konfiguratsiyasi [site.nt](../../site/site.nt), Pug karakasi va kirish skriptini saqlaydi; umumiy interaktivlik, primitivlar va maket butunlay `ui/` yoki `pkg/`ga pasga tushiriladi
- Umumiy demo maket [ui/_demo/](../../ui/_demo/): `_` prefiksi katalog faqat komponenta `demo/` qismida umumiy maket uslubi（masalan `.DemoRow`、`.DemoCol`、`.DemoMsg`）dan qayta foydalanish uchun mo'ljallangan; kompilyatsiya va taqsimot jarayoni pastki chiziqcha prefiksi kataloglarni avtomatik e'tiborga olmaydi

## 2. Karakas vositasi va kataloglar rejalashtirishi

- Yangi yaratishdan oldin [ui/](../../ui/)da mavjud komponentalar va [Komponentalar indeksi](./README.md#内置组件)ni ko'rib chiqing; qayta ishlatish mumkin bo'lgan asosiy imkoniyatlarni avval qayta ishlatish yoki kengaytirish lozim.
- Buyruqni bajarib katalog karakasini yarating, komponenta nomi kamel kasl（PascalCase）bo'lishi kerak:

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

- Ishlab chiqishdan oldin [JS kodlash qoidalari](../../skill/js.md)ni o'qing（sof funksiyalarda `class` yo'q, strelka funksiyalar, `const` deklaratsiyalari birlashtiriladi, ro'yxat o'zgaruvchilari `_li` bilan tugaydi, izohlar ingliz tilida yoziladi）.
- Tugunlar, so'rovlar va tozalash uchun barcha primitivlar [dom](../../ui/dom/) (`../dom/_.js`) dan import qilinadi:
  - Konteynerlar va teglar: `$div`、`$b`、`$btn`、`$span`、`$a`、`$img`、`$scroll`、`$new`
  - Amaliyotlar va qidiruvlar: `$txt`、`$cls`、`$toggle`、`$attr`、`$get`、`$has`、`$find`、`$style`、`$add`、`$ins`、`$rm`、`$clear`
  - Voqealar va unmount: `$on`、`$esc`、`$root`、`$un`（bir nechta unmount funksiyalarini biriktiradi va idempotent tozalashni ta'minlaydi）
- `document.createElement`ni to'g'ridan-to'g'ri chaqirish taqiqlanadi; dinamik ro'yxat bolalar tugunlarini tozalash yoki almashtirishda `$rm` yoki `$clear`dan foydalaning, `.textContent = ''`ga tayanmang, brauzer va sarvarsiz test muhitida xatti-harakatlar bir xil bo'lishini ta'minlang.
- Ma'lumotlar interfeysi backend'dan ajratiladi, ma'lumotlarni olish va holat callbacklari parametrlar orqali uzatiladi; tashqi ro'yxat yoki teglarni qabul qiladigan komponentlar `(lang) => ...` yuklagichini qo'llab-quvvatlashi yoki `setList`/`setLabels`/`setTitle` kabi joyida yangilash handlelarini taqdim etishi kerak, bu til almashtirilganda sahifa yangilanmasdan sinxron o'zgarishlar va foydalanuvchi interaktiv holatini saqlab qolishni ta'minlaydi（batafsil [Ko'p tillilik va hujjatlash qoidalari](./i18n.md)da）.
- Komponentalararo bog'liqliklarni to'g'ridan-to'g'ri nisbiy yo'l orqali import qiling（masalan `import '../Btn/_.js'` yoki `import scrollHide from '../scrollHide/_.js'`）, [dl.js](../../pkg/cli/src/cmd/dl.js) va `webc add` uzilmas bog'liqliklarni avtomatik tahlil qilib o'tkazadi.

## 4. Uslublar va ikonkalarni yozish（`ui/<Comp>/_.styl`）

- [Uslublar va uzluksiz dizayn qoidalari](./styl.md)ga amal qiling, avval `Lg` o'zgaruvchi tokenlari va `Btn`/`Badge` sinf nomlaridan foydalanishni afzal ko'ring, komponentalararo `@import` taqiqlanadi.

## 5. Mustaqil demo va hujjatlar yozish

- Demo qoidalari [Demo va xato izlash qo'llanmasi](./demo.md)da, matnlar va README qoidalari [Ko'p tillilik va hujjatlash qoidalari](./i18n.md)da keltirilgan.

## 6. Testlash va vizual qabul qilish

1. [ui.components.test.js](../../test/ui.components.test.js)ga yangi komponenta unit-testlarini qo'shing; `ui/` katalogiga qo'shish yoki o'chirish yoki komponentalararo bog'liqliklar o'zgarishi holatlariida [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) va [cli.test.js](../../test/cli.test.js)ni ham sinxron yangilang.
2. `bun test` buyrug'ini ishga tushirib, komponentlar harakatini, ikki bosqichli yig'ishni (`dl` -> `pub`), `add` orqali bog'liqliklarni o'rnatishni va namoyish sayti yig'ishini tekshiring.
3. `bun dev <Comp>` va `bun dev` buyruqlarini bajaring, brauzerda `http://127.0.0.1:3000` manzilini ochib, desktop (`1280x800`) va mobil (`390x844`) variantlarni tekshiring.

## 7. Ko'rib chiqish va ko'p tilli tarjima

- [JS kodi me'yorlari](../../skill/js.md) va [Uslub va uzluksiz dizayn me'yorlari](./styl.md) asosida takroriy kodlar va klass nomlari to'qnashuvlarini ko'rib chiqing.
- Xitoy tilidagi hujjatlar va ma'lumotnomalar yakuniy holatga keltirilgandan so'ng, `bun run tran` buyrug'ini ishga tushirib, qolgan tillar uchun versiyalarni sinxron yarating.
