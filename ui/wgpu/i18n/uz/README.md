# Yengil WebGPU runtime primitivlari

WebC 3D resurslar uchun yengil WebGPU runtime primitivlari. Toza JS moduli, uslub va namoyishlarsiz, fayl bo'yicha to'g'ridan-to'gir import va tree-shake optimallashtirishni qo'llab-quvvatlaydi. Katalog mas'uliyat bo'yicha uch qatlamga bo'lingan: ildiz qatlamida asosiy runtime, `geo/` geometriya va yo'nalishlar, `draft/` chizish, rang palitrasi va shader fragmentlari.

## Asosiy runtime (ildiz qatlam)

- `_.js`: `mount(host, init)` (adapter, qurilma, qurilma yo'qolishi, asinxron kechish, `onLeave` xavfsizlik tarmog'i va idempotent olishni boshqaradi) va `observe(host, onState)` (viewport ko'rinishliligi, sahifa yashirilishi, masshtab va kamaytirilgan dinamik effektlarni yagona kuzatishni ta'minlaydi) eksport qiladi
- `scope.js`: LIFO (oxirgi kirgan birinchi chiqadi) resurs scope fabrikasini eksport qiladi, `[own, slot, dispose, guard]` qaytaradi, asinxron inicializatsiya muvaffaqiyatsizligida qaytarish, o'zgaruvchi yagona resurs sloti almashtirishda qoldirish va olishdan keyin yangi resursni darhol yo'q qilishni yagona boshqaradi
- `loop.js`: harakat tsiklini hamda `READY`, `SKIP`, `STOP`, `NEXT` doimiylarini eksport qiladi, `requestAnimationFrame`, uyquvchi taymer o'ngirishini, kamaytirilgan dinamik effekt pauzani (`pause_reduced` orqali qo'lda o'chirish mumkin) va tayyor holat almashinishini yagona boshqaradi
- `point.js`: `pointHost`, `pointDoc`, `ndcOf` va `pointNdc` ni eksport qiladi, `dom/point.js` asosida global kursor tadbirlarini qayta ishlatadi, har kadrda yagona layout o'qishga birlashtiradi va fokus yo'qotish, chiqish hamda viewport o'zgarishini qayta tiklashni yagona boshqaradi
- `gpu.js`: `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (bayt soni uzilganda faqat ajratadi, maʼlumot uzilganda esa bir vaqtning oʻzida yuklaydi), `frameMake` (0-bogʻlanishdagi uniformlarni baham koʻradi va bir marta yuboradi), `attachMake`, `textureMake` (yuklash muvaffaqiyatsiz boʻlsa, teksturani avtomatik yoʻq qiladi), `canvasRelease` (vaqtinchalik ikki oʻlchamli kanvasni nolga qaytarib, WebKitʻning uni oʻz vaqtida qaytarib olishini taʼminlaydi), `pixelScale`, `dirtySync`, `canvasSize` va `contextInit` eksport qilinadi
- `pipeline.js`: `ADDITIVE`, `solidPipeline` (koʻp namunalashli chuqurlik pipelineʻi), `flatPipeline` (bufersiz, yagona namunalashli tekis pipeline) va `quadPipeline` (yagona namunalashli zarrachalar/toʻliq ekranli uchburchak lentasi pipelineʻi; shaffof boʻlmagan chiqish uchun aralashuvni oʻchirish maqsadida false uziladi) eksport qilinadi
- `solid.js`: yagona indeksli mesh (bitta `GPUBuffer` ga birlashtirilgan) va yagona uniform blokli ko'p namunalashli render kanalini qo'lga oladi, ichida `scope.js` orqali inicializatsiya qaytarish va idempotent qoldirishni ta'minlaydi, `[draw, stop, drop]` qaytaradi
- `target.js`: sof ikki oʻlchamli kanvas uchun `flatTarget` ishlatiladi va chuqurlik ilovasi ajratilmaydi. Uch oʻlchamli kanvas qayta ishlash mumkin boʻlgan rang va chuqurlik ilovalarini boshqaradi: yagona namunalashda kanvasga bevosita yozadi va faqat chuqurlik ilovasini ajratadi; tekis bosqichga oʻtilganda yoki oʻlcham oʻzgarganda ularni avtomatik ozod qilib qayta yaratadi; ajratish muvaffaqiyatsiz boʻlsa, ilgari yaratilgan ilovalarni avtomatik qaytarib oladi
- off-screen tugun va sahifa yechilishi kombinatsiyasini kuzatish uchun `onDetach` va `onLeave` bo'yicha [dom](../../../dom/i18n/zh/README.md) da `detach.js` ni ko'ring

## Geometriya va yo'nalishlar (`geo/`)

- `geo/strip.js`: degeneratsiya uchburchaklari orqali uchburchak lentasini birlashtiradi, Safari da `0xffff` indeks qayta boshlanishida butun chizishni tashlab yuborish muammosidan qochadi
- `geo/svgPath.js`: `strokePath`, `tracePath`, `contourSpans` va `extrudeRibs` ni eksport qiladi, 3D wireframe qatlam uchun kontur chizish va siqish chiziqlarini qayta ishlatish mo'ljallangan
- `geo/pen.js`: 16×16 harakat tartibi yo'nalish proeksiyasini hamda qo'shni harakatlar kesishish oralig'ini hisoblaydigan `writingSpan(from, to)` ni eksport qiladi

## Chizish va shader fragmentlari (`draft/`)

- `draft/_.js`: Umumiy chizish davomiyligi `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`, umumiy ekstruziya egri chiziqlari (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), suv sirti to'lqinlari (`MENISCUS`), subpiksel qiyalik chiziqlari (`HATCH`), yupqa oraliq qatlam bo'yash (`SPACER`), kontur (`PEN`), tahlil segmentlari (`SEGMENT`), koordinata o'qlari (`AXES`), muhandislik to'ri (`GRID`), suv sirti to'ldirish (`LIQUID_FILL`), kontakt soyasi (`CONTACT_SHADOW`) va tor yopishuv cheti (`SEAM_FADE`) ni birlashtirib eksport qiladi
- `draft/stack.js`: toza hisoblash qatlamlash funksiyasini `stackPress` ni eksport qiladi, yuqoridan pastga tartibda `[lower, upper, cap, impact]` sof masofa va demping aloqa zarbini hisoblaydi, 3D emblem va matn bosib yopish uchun qayta ishlatiladi
- `draft/letter.js`: emblem va 3D matn uchun parametrlar ofsetlarini (`YAW` dan `PALETTE` gacha), `paramsMake()`, `wordTheme()` va `themeApply()` hamda to'lqin, fokus va tartibdan chiqish doimiylarini yagona eksport qiladi
- `draft/enamel.js`: umumiy sirt soyalashi, profil chizig'i va ko'tarilish WGSL fragmentlarini eksport qiladi, [3D emblem](../../../Word3d/i18n/zh/README.md) va [3D matn](../../../Text3d/i18n/zh/README.md) uchun qayta ishlatiladi
- `draft/wgsl.js`: umumiy shader fragmentlari `ROTATE` va `BAND` ni eksport qiladi
- animatsiya jarayoni, radian konstantalari va kuzatuv funksiyalari [ease](../../../ease/i18n/zh/README.md) haqida ko'ring, `../ease/_.js` dan zarur bo'lganda import qilinadi
