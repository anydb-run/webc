# preload modulining oldindan yuklashi

`preload(loader)` `[load, peek]` ni qaytaradi. `load()` birinchi marta chaqirilganda yuklash boshlanadi; bir xil modulga bir vaqtda qilingan chaqiruvlar bitta Promise'dan foydalanadi. Xatolik yuz berganda keyingi chaqiruvda modul qayta yuklanadi. `peek()` allaqachon yuklangan modulli sinxron ravishda qaytaradi, yuklash tugamagan bo'lsa `undefined` qaytaradi.

`onIntent(button, load)` kursor element ustiga kelganda, bosilganda yoki klaviatura fokuslanganda modulni oldindan yuklaydi, tinglashni bekor qilish funksiyasini qaytaradi. Faqat modullarni oldindan yuklash, foydalanuvchi bosgach biznes ma'lumotlarini so'rash hamda kutish va qayta urinishni `lazyView` yoki `lazyDialog` orqali ko'rsatish tavsiya etiladi.

## Parametrlar va eksportlar

- `loadCached(loader)` yuklab olish funksiyasini qaytaradi. Dastlabki chaqiruv va bir vaqtning o‘zida amalga oshirilgan chaqiruvlar bitta Promise’dan foydalanadi; muvaffaqiyatli yakunlanganda keshlangan qiymat sinxron ravishda qaytariladi, muvaffaqiyatsiz bo‘lsa, qayta urinish mumkin. Bu yuklab olingan komponentlarni sinxron ravishda joylashtirish talab qilinadigan holatlar uchun mos keladi.
- `loadOnce(loader)` faqat yuklash funksiyasini qaytaradi; natijani sinxron o'qishni talab qilmaydigan tugma va pop-up oynalar uchun mos. Bir vaqtda qilingan chaqiruvlar bitta Promise'dan foydalanadi, xatolik yuz berganda qayta urinish mumkin.
- `preload(loader)`: `loader()` Promise yoki kutilishi mumkin bo'lgan modul importi natijasini qaytaradi. `load()` umumiy yuklash Promise'ini qaytaradi; yuklash muvaffaqiyatsiz bo'lsa kesh tozalib keyingi qayta urinishga tayyorlanadi, `peek()` yuklashi tugagan modulli qaytaradi.
- `onIntent(el, load)`: `el` elementining `pointerenter`, `pointerdown` va `focus` voqealarini kuzatib `load()` funksiyasini chaqiradi, tinglashni bekor qilish funksiyasini qaytaradi. Voqea yuz berganda yuklash xatoligi e'tiborga olinmaydi; asosiy yuklashda `load()` funksiyasini yana chaqirib xatoni qayta ishlov berish mumkin.
