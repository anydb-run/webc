---
publish: false
---

# Kristall Uçuvchi Tarelkalar va Qavs Traektoriya Jangchi Samolyotlari

Indie o'yin besh ta uchuvchi tarelkani ko'rsatadi. Jangchi samolyotni sudrab nişon oling, bosib turib o'q uzang. Har bir tegishda bitta energiya hujayrasi yo'qotiladi, uchuvchi tarelkalar yon tomonga chiqib qochadi.

```js
const game = Captcha3d(stage, field, onBreak, onExpire)
game.setActive(false)
game.drop()
```

- `field` – savol beruvchi tomon tomonidan yaratilgan 5761 bayt ma'lumot, harakatning boshlang'ich fazasi va almashtirib saqlangan naqsh yorqinligini o'z ichiga oladi. Komponent to'g'ri javob, legenda yoki tarmoq bilan aloqaga chiqmaydi.
- `onBreak(commands, input, x, y)` amallar jurnali, kiritish turi va yengilish nuqtasini qabul qiladi. Ko'ordinata tizimi 1000 × 1200. Vaqt tugashi `onExpire()` ni yoqadi. Ikki natijadan faqat biri yoqiladi.
- `setActive(false)` tugmalarni bo'shatadi va chizishni to'xtatadi, vaqt davom etadi. Olib tashlash uchun `drop()` ishlatiladi.
- WebGPU tumanliklar, kristall aks etishi va uchuvchi tarelka korpusi uchun mas'ul. Dinamik effektlar kamaytirilganda, qurilmada aloqa yo'qolganda yoki WebGPU bo'lmaganda tekis tarelka, naqsh va bir xil amallar saqlanadi.
- Matnlar komponent lug'ati orqali taqdim etiladi. Sirpanish paneli va izoh gorizontal o'rta nuqtani umumiy qilib oladi; til almashtirilganda matn, kirish imkoniyati nomlari va teskari sanov raqamlari o'z o'rnida yangilanadi.
