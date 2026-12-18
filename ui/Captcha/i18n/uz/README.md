# Ko‘p bosqichli ikkilik tizimdagi nuqtani tanlash kaptchasi

`@i18n.site/icode` ikkilik kodlash protokoliga asoslangan belgilash orqali tasdiqlash komponenti; ichida `POST /captcha` orqali sinov olish, muvaffaqiyatsizlikda joyida yangilash, ko'p tilli real vaqtda almashish va FIFO ketma-ket pop-up navbatchasi mavjud. `hix` ramkasining server tomonidagi tasdiqlash middleware'iga hamda `reqCap` faol tasdiqlashiga mos.

- Ulash: `Captcha(dom, onSubmit, opt_li?)` ochirib qo'yish funksiyasini qaytaradi. `POST` so'rovi orqali `CAP_PATH` (standart: `/captcha`) manzildan `Challenge` kadr olinadi; belgilash tugagach `(Seed, Vec<(u16, u16)>)` kodlanib `onSubmit(frame, signal)` chaqiriladi: `Uint8Array` qaytarilsa sinov joyida yangilanadi, `false` qaytarilsa sinov qayta olinadi, `true` yoki `undefined` qaytarilsa tugallangan holatga o'tiladi va `CAP_DONE` ishga tushiriladi
- Pop-up: `captchaOpen(onSubmit, opt_li?)` shisha pop-upda tasdiqlashni ishga tushiradi va `onSubmit` ni uzatadi; tugallanganda `true`, pop-up yopilganda yoki tashqi `CAP_SIGNAL` to'xtatganda `undefined` qaytaradi
- Integratsiya: `captchaSolver(opt_li?)` `[handler, abort]` FIFO ketma-ket pop-up ishlovchisini qaytaradi; `captchaSolve` standart instans bo'lib, to'g'ridan-to'g'ri `netConf([[NET_ON_CAPTCHA, captchaSolve]])` ga uzatish mumkin. Bir nechta tasdiqlash so'rovi bir vaqtda ishga tushirilganda ular kelish tartibida birma-bir pop-upda ochiladi; navbatchada kutayotgan chaqiruv `AbortSignal` orqali to'xtatilganda joriy pop-upga xalaqit bermasdan darhol chiqadi, joriy faol chaqiruvni to'xtatish yoki pop-upni yopish esa navbatchadagi keyingi elementga o'tadi
- Kodlash-dekodlash: `js/codec.js` `@i18n.site/icode` eksporti `challengeDecode` va `clickEncode` dan qayta foydalanadi; koordinatalar to'g'ridan-to'g'ri raqamli massiv sifatida uzatiladi

## Parametr doimiy qiymatlari (`[[kalit, qiymat], ...]`)

- `CAP_PATH`: sinov kadrini olish uchun `POST` yo'li yoki manzili, standartda `/captcha`
- `CAP_CHALLENGE`: ixtiyoriy oldindan yuklanadigan ikkilik sinov kadrining `Uint8Array` qiymati; tahlil muvaffaqiyatsiz bo'lsa avtomatik `CAP_PATH` ga qaytiladi
- `CAP_DOM`: ixtiyoriy pop-up ulanadigan konteyner tuguni
- `CAP_SIGNAL`: ixtiyoriy `AbortSignal`; to'xtatilganda pop-up yopiladi va bajarilayotgan so'rov bekor qilinadi
- `CAP_DONE`: ixtiyoriy tugallanish callback'isi; muvaffaqiyat holati ko'rsatilgach ishga tushiriladi
- `SOLVER_FN` / `SOLVER_ABORT`: `captchaSolver()` qaytaradigan demak indeks doimiy qiymatlari
