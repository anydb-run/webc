# Nebyula uchish CAPTCHA

Oq fonli kartadagi toʻq sariq harakatli diagrammaga qarang, pastdagi jangchi samolyotni shu xil naqshli uchuvchi toʻrsimga surib olib yoʻnaltsangiz va bosib turib oʻq uzating. Bir xil uchuvchi toʻrsimga 300 millisekund davomida uzluksiz nishonlansa, hayot shkalasidan bir katak kamayadi. Bosishni tugatish, siljitish yoki nishonni almashtirganda toʻliq kamaymagan hayot shkalasi qismi qayta tiklanadi. Ikkinchi marta hayot kamaytirilganda uchuvchi toʻrsimon qolgan toʻrt uchuvchi toʻrsimondan birini tasodifan tanlab joyini almashtiradi. Yorqin chetini kuzatib boshlangan naqshga qayta nishonlang, toʻrt katak toʻliq kamaytirilsa nishon yoʻq qilinadi. Har bir bosqich 25 soniya. Teskari sanash shkalasi yashildan sariqqa oʻtadi, oxirgi 5 soniyada qizilga oʻtib yengil miltillaydi. Notoʻgʻri nishonni yoʻq qilish, tasdiqlash muvaffaqiyatsiz yoki vaqt tugaganda oq fonli karta "Tasdiqlash muvaffaqiyatsiz" deb koʻrsatadi. "Shu yerdan yana oʻynash" degan havolani bosganda yangi savol olinadi.

- Sensor ekranda ikki barmoq bilan bir vaqtda nishonlab va oʻq uzatish mumkin. Desktop versiyada sichqoncha bilan jangchi samolyotni surib olib yoʻnaltsing, F tugmasini yoki otish tugmasini bosib turib oʻq uzating.
- Savol olish, diagramma dekodlash yoki joʻnatishni kutish 8 soniyadan oshganda joriy amal bekor qilinadi, qayta urinish tugmasini bosganda yangi savol olinadi. Joʻnatilgan amallar avtomatik ravishda qayta joʻnatilmaydi.
- Fokus yoʻqotilganda namuna olish va chizish toʻxtatiladi. Oyna faollashishni kutishda ishga tushirish tugmasi koʻrsatiladi, qayta fokuslanganda avtomatik davom etadi. Teskari sanash davom etadi, agar muddat oshib ketgan boʻlsa, sahifaga qaytganda hali ham qayta urinish sahifasida qolasiz.
- Toʻq sariq strelka ikki oʻlchovli SVG diagrammaga koʻrsatadi. Uchuvchi toʻrsimon ichidagi uch oʻlchovli zarrachalar naqshi tasodifiy burchakdan boshlab vertikal oʻq atrofida toʻliq aylanib sikllik ravishda koʻrsatiladi. Oʻyin [Captcha3d](../Captcha3d) orqali render qilinadi, tilni almashtirganda joriy savol, nishonlash joyi va jarayon saqlanib qoladi.

## Ulanish

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` `[id, hint, field]` qaytaradi. Savol raqami 16 bayt, rasm SVG Blob, oʻyin maʼlumotlari Uint8Array.
- `submit(id, commands, trace, signal)` `[PASS]` yoki `[RETRY]` qaytaradi. Muvaffaqiyatsiz javob yangi savolni oʻz ichiga olmaydi. Tarmoq xatoligi toʻgʻridan-toʻgʻri tashlanadi.
- `commands` har 50 millisekundda bir bayt. Trayektoriya `[kiritish turi, sarflangan millisekund, namunaviy nuqtalar]`, har bir nuqta topshirishgacha boʻlgan millisekundlar, kanvasga nisbatan yon va vertikal koordinatalar hamda toʻxtash nuqtasi belgisi. Faqat joriy savol faol boʻlgan paytda butun sahifa uchun koʻrsatkich yozib olinadi, eng koʻp 63 nuqta saqlanadi. Harakat hodisasi kelib tushmaganida nuqtalar roʻyxati boʻsh boʻladi.
- `unmount()` chaqirilishi orqali kuzatuvlar, animatsiyalar, rasm manzillari va toʻliq bajarilmagan soʻrovlarni tozalang. Oynani yopganda false qaytariladi, muvaffaqiyatli boʻlganda true qaytariladi.

Lokal demo Worker ichida Wasm chaqiradi, operatsiyalarni sinash uchun mos. Server tomonda tekshirish talab qilinganda [Captcha.api](../Captcha.api) dan foydalaning.
