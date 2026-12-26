# Animatsiya jarayoni va sekinlash

Bir xil vaqt o'qi bo'ylab glif, pozitsiya va shaffoflikni hisoblanadi. Funksiyalarni kerak bo'lganda import qilish kifoya, kanvas yoki grafik qurilma talab qilinmaydi.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` qiymatni 0 dan 1 gacha cheklaydi. Shu oralikdagi qiymatlar uchun `smooth(x)` chaqirilsa, o'zgarish ikki uchida sekinlaydi.
- `progress(x, start, end)` 0 dan 1 gacha cheklangan chiziqli jarayonni qaytaradi. `ramp` shu xil parametrlarga ega, silliq jarayonni qaytaradi. Boshlanish va tugash qiymatlarini almashtirish orqali teskari oynash mumkin. Ikkisi teng bo'lsa, jarayon shu lahzada 0 dan to'g'ridan-to'g'ri 1 ga o'tadi.
- `press(x, start, end, power = 2.2)` daraja bo'yicha tezlashtirilgan bosish progressini qaytaradi; dastlabki qismida sekin boshlanadi, so'nggi qismida tezlanib o'rniga tushadi. `power` qancha katta bo'lsa, urilishdan oldin o'rniga tushish shuncha aniq bo'ladi.
- `settle(t, damping = 18, freq = 34)` aloqa paytidan keyingi amortizatsiyalangan sinusoidal so'rish impulsini qaytaradi. `t <= 0` bo'lsa 0 qaytariladi; o'rniga tushishdagi kichik tushish yoki qayta tepishni ustiga qo'shish uchun mos.
- `mix(a, b, u)` nisbat bo'yicha interpolyatsiya qiladi. Nisbat 0 dan 1 gacha bo'lgan oralikdan chiqqanda, asl yo'nalish bo'ylab uzaytiriladi.
- `follow(from, to, rate, dt, eps = 0)` o'tgan soniyalar soni `dt` ga qarab eksponensial ravishda maqsadga yaqinlashadi. Musbat `rate` qancha katta bo'lsa, kuzatish shuncha tez bo'ladi. Musbat `eps` berilganda, qolgan masofa shu qiymatdan kichik bo'lsa, maqsad to'g'ridan-to'g'ri qaytariladi, bu yangilanishni to'xtatish uchun qulay.
- `TURN` to'liq aylanish radianga teng.

Funksiyalar pleyback holatini saqlamaydi, taymer yaratmaydi, unmount qilish shart emas.
