# Kemajuan animasi dan pelembutan

Kira bentuk glif, kedudukan dan kelegapan pada garis masa yang sama. Import fungsi mengikut keperluan sahaja, tanpa kanvas atau peranti grafik.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` mengehadkan nilai kepada 0 hingga 1. Panggil `smooth(x)` untuk nilai dalam julat ini bagi melambatkan perubahan di kedua-dua hujung.
- `progress(x, start, end)` mengembalikan kemajuan linear yang dihadkan kepada 0 hingga 1. Parameter `ramp` sama, tetapi mengembalikan kemajuan yang dilembutkan. Tukar nilai mula dan tamat untuk main balik. Apabila kedua-duanya sama, kemajuan berubah terus daripada 0 kepada 1 pada saat itu.
- `press(x, start, end, power = 2.2)` mengembalikan kemajuan penindihan berakselerasi kuasa; fasa awal bermula perlahan, fasa akhir pecut ke kedudukan. Nilai `power` yang lebih besar menjadikan pergerakan sebelum impak dan memadu rapat semakin ringkas dan tajam.
- `settle(t, damping = 18, freq = 34)` mengembalikan impuls tumbukan sinus beredam selepas saat sentuhan. Apabila `t <= 0`, ia mengembalikan 0; sesuai untuk digabungkan sebagai tenggelaman halus semasa menetapkan kedudukan atau pantulan.
- `mix(a, b, u)` melakukan interpolasi mengikut nisbah. Apabila nisbah melebihi 0 hingga 1, ia melanjutkan ke arah asal.
- `follow(from, to, rate, dt, eps = 0)` menghampiri sasaran secara eksponen mengikut bilangan saat `dt` yang berlalu. Semakin besar `rate` positif, semakin cepat ia mengikut. Apabila `eps` positif diberikan, sasaran dikembalikan terus jika jarak baki kurang daripada nilai itu, memudahkan pemberhentian muat semula.
- `TURN` mewakili radian bagi satu pusingan penuh.

Fungsi tidak menyimpan keadaan main balik, tidak mencipta pemasa dan tidak perlu dinyahpasang.
