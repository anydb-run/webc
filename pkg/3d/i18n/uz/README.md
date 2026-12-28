# @webc.site/3d

WebC 3D resurslari uchun moʻljallangan WGSL siqish vositasi, Rspack yuklagichi va WebGPU tekshirish standarti komanda qatori dasturi. Runtime bogʻliqlik yoʻq, brauzerda dekodlash talab qilinmaydi.

Компонентлар олдиндан кўриш ва сайтни қуришда битта шейдер сиқмоқ логикаси ишлатилади. Олдиндан кўриш нуқтаси хотирада яратилади, вақтинча скрипт ёзилмайди. Скрипт сиқмоқдан фойдаланиш учун `import pack from '@webc.site/3d'` деб стандарт равишда экспорт қилади.

## Oʻrnatish va avtomatik siqish

Ixtiyoriy ishlab chiqish bogʻliqligi sifatida oʻrnatiladi:

```sh
bun i -D @webc.site/3d
```

Loyihada `@webc.site/3d` oʻrnatilgach, `@webc.site/rsbuild` ishlab chiqarish qurilishida `@webc.site/3d/loader.js` yordamida barcha `*.wgsl.js` fayllarni avtomatik siqadi; ushbu paket oʻrnatilmagan saytlarga hech qanday taʼsir koʻrsatilmaydi.

## Komanda qatori

- `webc-3d mesh <resurslar katalogi...>`: Hosil qilingan indekslarni, sement chegaralarini va Safari mosligini tekshiradi, brauzerni ochish shart emas
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: shaderʼni siqadi va raw / gzip / Brotli hajmlari hamda siqish nisbatlarini chiqaradi
- `webc-3d check <shader.wgsl.js...>`: `--browser chrome|webkit|safari|both|all` orqali brauzer tanlanadi (standart `chrome`, `both` — headless `chrome` va offscreen `webkit`), kengaytirilgan va siqilgan holatlar bir vaqtda kompilyatsiya qilinadi, xato yoki ogohlantirish mavjud bo'lsa nolga teng bo'lmagan chiqish kodi qaytariladi
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: aktivlar katalogidagi `bench.js` o'qiladi va shader hajmi, boshlash, CPU hamda WebGPU vaqti o'lchanadi
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: `bench.js` asosida har bir bosqich ekran rasmlari eksport qilinadi, `--diff` ko'rsatilganda piksel xatolik statistikasi chiqariladi
- `webc-3d preview <assetDir> [-p 3200]`: yorugʻ va qorongʻi foni almashtirish hamda kadr tezligi koʻrsatish imkoniga ega haqiqiy vaqtda oldindan koʻrish xizmatini ishga tushiradi
- `webc-3d audit <target>`: build katalogi yoki URL tekshiriladi; standart headless `chrome` ishlatiladi, `--browser webkit` orqali macOS offscreen WebKit, `--browser both` orqali headless qo'sh dvigatel rejimi ishga tushiriladi; `--paths` orqali sahifalar, `--viewports` orqali ko'rinish maydonlari, `--wait` orqali tayyor bo'lgandan keyingi kutish millisekundlari ko'rsatiladi; stereoskopik sarlavhali bosh sahifa kontur chizilgach glif kontrastini tekshiradi (URL rejimida yuklash boshidagi xatolarni qayd etish imkoni yo'q)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` — komponentni to'g'ridan-to'gi tasdiqlaydi, sayt qurish va sahifa auditidan o'tkazib yuboradi. Animatsiyani alohida ko'rish uchun `webc-3d preview ui/Captcha3d` buyrug'ini ishga tushirish mumkin, ekranga bosib qayta ko'rsatish mumkin. Komponentning `bench.js` faylida `cssHeight` orqali balandlik belgilanishi, `fixture()` orqali Bun'da namuna baytlari yaratilishi mumkin; brauzerdagi `poseMake(data)` ushbu namunani qabul qiladi.
- `webc-3d verify <buildKatalogi> <aktivlarKatalogi...> -o <chiqishKatalogi>`: yetkazib berishdan oldin meshlar, shaderlar, benchmarks, kalatraverslar va haqiqiy sahifalar tekshiriladi; bir sessiyada yagona headless brauzer yoki Safari avtomatlashtirish oynasidan foydalaniladi va yakunida, xato yoki uzilish signalida ochiladi; standart headless qo'sh dvigatel `both` (`chrome` + offscreen `webkit`), faqat `--browser safari` yoki `all` aniq ko'rsatilganda haqiqiy Safari oynasi ochiladi; `WEBC_SAFARI_DRIVER=mcp` tizim MCP driverini chaqirish, `WEBC_SAFARI_DRIVER=tp` texnik ko'rish versiyasini alohida tekshirish uchun qo'llanadi; muvaffaqiyatsizlikda nolga teng bo'lmagan kod qaytariladi
- Offscreen `webkit` driver manba kodi `native/webkit/` da joylashgan, birinchi ishga tushirishda avtomatik `zig cc` (zaxira `/usr/bin/clang`) yordamida kompilyatsiya qilinadi va `.cache/webkit-runner` da saqlanadi
- Safari avtomatlashtirishiga ruxsat berilmagan bo'lsa, asbob faqat interaksion bo'lmagan ruxsat berishga urinadi; huquqlar yetishmasa yoki parol kiritish talab qilinadigan holatlarda bevosita xato qaytaradi

## Shader cheklovlari

- Faqat inglizcha identifikatorlar, oʻnli son tizimidagi real son doimiylari va qator izohlaridan foydalaniladi; blok izohlari siqishni buzadi
- Kirish nuqtalari nomlari (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), xossalar nomlari va vektor komponentlari saqlanib qoladi
- Siqish qoidalarini oʻzgartirgach, kompilyatsiya va tasvir ekvivalentligini `webc-3d check` va `webc-3d shot --diff` orqali tekshiring
