# Ko‘p bosqichli ikkilik tizimdagi nuqtani tanlash kaptchasi

Nol qaramlikka asoslangan ikkilik kadr protokoli orqali ishlaydigan nuqtani tanlash kaptcha komponenti. U ko‘p tillarda real vaqt rejimida almashtirish, konfiguratsiya yaratish va tekshiruv interfeys manzillarini qo‘llab-quvvatlaydi; bosishni tekshirish to‘liq orqa tizimda bajariladi.

- Ulash: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` — uzilish funksiyasini qaytaradi
- Pop-up: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` — shisha pop-up oynasida tekshiruvni bajaradi va orqa tizimdan qaytarilgan ikkilik o‘tish jetonini `Uint8Array` ko‘rinishida qaytaradi
- Protokolni yechish moduli `js/` katalogida joylashgan, joylashuv massivini qaytaradi va dinamik obyekt ajratmaydi

## Parametrlar

- `dom`: ulanadigan konteyner tuguni
- `create_url`: ikkilik sinov kadrini olish uchun `GET` interfeys manzili (majburiy)
- `verify_url`: ikkilik bosish koordinatalarini yuborish uchun `POST` interfeys manzili (majburiy)
- `browser_id`: brauzerga bog‘langan identifikator `string | Uint8Array` (majburiy, standart qiymasi yo‘q)
- `fetch_bin`: ikkilik so‘rov ishlagichi (majburiy), imzosi: `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: tekshiruv muvaffaqiyatli bo‘lganda ishga tushadigan qaytarish funksiyasi; orqa tizimdan qaytarilgan o‘tish jetonini `Uint8Array` ko‘rinishida qabul qiladi
