# Nom, qisqa kod va aliaslar bo‘yicha qidirishni qo‘llab-quvvatlaydigan yagona tanlovli ochilma ro‘yxat

Kalit so‘z kiritib variantlarni saralang; yo‘nalish tugmalari va Enter yordamida tasdiqlang yoki sichqoncha, sensorli ekran orqali tanlang. Esc tahrirni bekor qilib, avvalgi variantni tiklaydi. Kiritish maydonidan chiqilganda to‘liq mos keladigan mazmun avtomatik tasdiqlanadi. Qalqib chiquvchi qatlam joylashuv uchun [dropPanel](https://webc.site/zh/ui/dropPanel) dan foydalanadi, uzun ro‘yxatlar esa [Scroll](https://webc.site/zh/ui/Scroll) virtual aylantirish panelidan qayta foydalanadi; saralashdan keyin balandlik mazmunga mos ravishda o‘zgaradi.

```js
const city = SelectSearch(form)
city.init('Shahar', [['tokyo', 'Tokio'], ['paris', 'Parij']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Havo porti', [
  ['pudong', 'Shanxay Pudong', 'PVG', ['Shanxay', 'Pudong']],
  ['haneda', 'Tokio Haneda', 'HND', ['Tokio', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` `dom` ichiga joylashadi. Foydalanuvchi yangi variantni tasdiqlaganda `onChange(value)` chaqiriladi. Qalqib chiquvchi qatlam standart ravishda kiritish maydoni kengligiga teng bo‘ladi; muvofiqlashtirish elementi sifatida biriktirilgan shakl qatorini uzatish ham mumkin.
- `init(label, item_li, value?)` belgi va variantlarni joyida yangilaydi. Har bir element `[noyob qiymat, nom, qisqa kod?, aliaslar ro‘yxati?]` ko‘rinishida bo‘lib, barcha maydonlar satr (string) shaklida beriladi; aliaslar ro‘yxati satrlar massividir. Nomlar qisman moslashni, qisqa kodlar va aliaslar esa prefiks moslashini qo‘llab-quvvatlaydi. Qisqa kod belgilanganda, tanlanganidan keyin qisqa kod ko‘rsatiladi, nom esa ustida qalqib chiqadi.
- `value` ko‘rsatilmaganda joriy tanlov saqlanadi; ishlamay qolgan holda birinchi element tanlanadi. Bo‘sh ro‘yxat kiritish maydonini faolsizlantiradi. Ro‘yxat yangilanganida kiritilayotgan kalit so‘z saqlanib qoladi.
- `input` — asl (nativ) kiritish maydoni. `getVal()` tasdiqlangan qiymatni qaytaradi; bo‘sh ro‘yxatda bo‘sh satr qaytariladi. `isEditing()` joriyda tasdiqlanmagan kiritish mavjudligini bildiradi.
- `setVal(value, notify = false)` variantni belgilaydi; standart ravishda qaytarma funksiyani (callback) chaqirmaydi. Mavjud bo‘lmagan qiymatlar e’tiborga olinmaydi.
- `unmount()` qalqib chiquvchi qatlamni yopadi, shuningdek, tugunlar, tinglovchilar va til obunalarini tozalaydi.
