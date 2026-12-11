# Uslub va uzluksiz dizayn standartlari

[Lg](../../ui/Lg/) dizayn tokenlari, [Bg](../../ui/Bg/) uzluksiz kanvasi va [Btn](../../ui/Btn/) tugma tizimi asosida ishlab chiqiladi; uslub sodda va qayta ishlatiladigan bo‘lishi, gradientlar hamda o‘lchamlar esa qayta-qayta qo‘lda yozilmasligi kerak.

## 1. Asosiy uslub komponentlari va o‘zgaruvchan tokenlardan qayta foydalanish

- Ko'p joyda qayta ishlatiladigan ranglar, gradatsiyalar va joylashuv parametrlari uchun avvalo `Lg` orqali `:root` da muallal qilishgan asosiy o'zgaruvchilardan foydalaning (zaxira standart qiymatlar bilan alohida komponentni mustaqil ko'rib chiqish imkonini ham beradi); faqat bitta komponentda ishlatiladigan mahalliy vizual qiymatlarni esa komponentning `_.styl` faylida bevosita yozing:
  - Ranglar darajalari: `var(--c-ink, #111)`、`var(--c-txt, #333)`、`var(--c-sub, #666)`、`var(--c-meta, #86868b)`、`var(--c-line, #00000014)`
  - Urg‘u va reaksiya: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Sirtlar va sarlavhalar: `var(--bg-glass)`、`var(--bg-main)`、`var(--bg-head)`、`var(--sh-head)`
  - Joylashuv ritmi: `var(--w-max)`、`var(--pad-x)`、`var(--inset-x)`、`var(--sp-sec)`
- Tugma uslublari JS orqali `import '../Btn/_.js'` qilib, sinf nomlaridan qayta foydalanish yo‘li bilan birlashtiriladi; biznes komponentlari yoki `demo/_.styl` da tugma o‘lchamlari va fonini qayta yozish taqiqlanadi:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: oddiy, asosiy rangli va xavfli tugmalar
  - `.BtnC`: `44x44px` o‘lchamdagi doiraviy suzuvchi asbob tugmasi (`Back`, `I18nBtn`, `SearchBtn` uchun umumiy)
  - `.BtnIco`: `32x32px` o‘lchamdagi satr ichi ikonka tugmasi (siqilib navbatga o‘tib qolmasligi uchun avtomatik `flex-shrink: 0`)
- Bet yoki alohida komponentni sinovdan o‘tkazish uchun fon sifatida JS orqali `import '../Bg/_.js'` qilib, uzluksiz ipakdek yumshoq yorug‘lik kanvasidan qayta foydalaniladi; gradient fonlarni ko‘chirib yopishtirish taqiqlanadi.

## 2. Doiraviylash va sinf nomlari to‘qnashuvining oldini olish

- Barcha uslublar komponentning o‘z ildiz sinfi ostida yoziladi (masalan, `.Card`, `.Tab`, `.Box`).
- Komponent ichidagi qismiy elementlarning sinf nomlari boshqa komponentlarning ildiz sinflari bilan bir xil bo‘lishi qat’iyan taqiqlanadi, chunki ular birgalikda joylashtirilganda uslublar o‘zaro aralashib ketishi mumkin:
  - `Box` pop-uyasi mazmuni uchun `.BoxCard` ishlatiladi, u `Card` komponentining `.Card` sinfi bilan bir xil nomlanmaydi
  - `Tab` belgilar paneli uchun `.TabNav` ishlatiladi, u `Nav` komponentining `.Nav` sinfi bilan bir xil nomlanmaydi (`pointer-events: none` meros olinishining oldini olish uchun)
  - `Scroll` namoyish elementlari uchun `.Item` ishlatiladi, u `.Card` bilan bir xil nomlanmaydi
- `_.styl` yoki `demo/_.styl` da komponentlar o‘rtasida `@import` qilish taqiqlanadi; bog‘liq uslublar JS orqali `import '../Other/_.js'` orqali avtomatik kiritiladi.

## 3. Uzluksiz suyuq shisha dizaynining detallari

- Katta oq qutilarni qatlam-qatlam joylashtirishdan voz kechiladi: mazmun bevosita `Bg` suyuq kanvasiga joylashtiriladi, qalin oq fonli katta panellar va butun kenglikdagi oq yuqori panel ishlatilmaydi.
- Tushirib ochiladigan menyuda [Select](../../ui/Select/) komponentining maxsus shisha-tuman ko'rinishidagi suzma qatlami `.SelMenu` dan foydalaning; brauzerning standart qora `<select>` menyusi bevosita ochilib dizayn sifati buzilishiga yo'l qo'ymang.
- Mobil qurilmalar va tekislash detallari:
  - Qidiruv pop-uyasidagi ro‘yxat konteyneri `.CardLi` bilan yuqoridagi kiritish maydoni `.SearchHead` o‘ng va chap tomonlari bo‘yicha hech qanday og‘ishsiz tekislanadi
  - Mobil qurilmalarda qidiruv pop-uyasi yuqoriga tekislanib, virtual klaviatura tomonidan yopiladi; kiritish maydoni shrifti `16px` dan kichik bo‘lmaydi, shunda iOS avtomatik ravishda kattalashtirmaydi
  - Tor ekranlarda tarmoq avtomatik ravishda bitta ustunga yig‘iladi, bu esa betning `scrollWidth <= innerWidth` bo‘lishini ta’minlaydi

## 4. Stylus, shriftlar va resurslarni yozish talablari

- Oddiy komponentlar va `demo/` ichidagi `.styl` fayllarda `font-family` belgilash taqiqlanadi; butun saytda onlayn o'zgaruvchan shriftlar [site.nt](../../site/site.nt) ning `css:` maydoni orqali yagona tarzda kiritiladi (standart ravishda `18s` shriftlar paketining `t` sans-serif va `c` monospacer shriftlari yuklanadi). [Bg](../../ui/Bg/) esa `@layer base` orqali global shriftni, shakl elementlarining shrift merosini hamda `.Mono` monospacer yordamchi sinfini yagona tarzda belgilaydi (monospacer ko'rsatish yoki kirish uchun `Mono` sinfini qo'shing yoki `<code>`/`<pre>` ishlang).
- Standart CSS xususiyatlari yoziladi, `-webkit-` prefikslari qo‘lda yozilmaydi; piksel o‘lchamlari imkon qadar butun sonli `px` qiymatlarda beriladi.
- Stylus faqat asosiy indentsiya va o‘zgaruvchilardan foydalanadi; maxsus funksiyalar yoki murakkab mikslardan foydalanish taqiqlanadi.
- Komponent ikonkalari `ui/<Comp>/svg/` ga joylashtiriladi va `_.styl` da `./svg/xxx.svg` nisbiy yo‘li orqali havola qilinadi; `webc dl` va `webc pub` ularni avtomatik skanerlab, ichiga kiritadi yoki ajratib takrorlanishlarini bartaraf etadi.
