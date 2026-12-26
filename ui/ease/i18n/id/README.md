# Progres Animasi dan Easing

Menghitung glyph, posisi, dan opasitas pada satu timeline yang sama. Cukup impor fungsi sesuai kebutuhan, tanpa kanvas atau perangkat grafis.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` membatasi nilai pada rentang 0–1. Memanggil `smooth(x)` untuk nilai dalam rentang ini akan memperlambat perubahan di kedua ujung.
- `progress(x, start, end)` mengembalikan progres linear yang dibatasi ke rentang 0–1. `ramp` menerima parameter yang sama dan mengembalikan progres halus. Tukar nilai awal dan akhir untuk memutar mundur. Jika keduanya sama, progres langsung berubah dari 0 menjadi 1 pada momen tersebut.
- `press(x, start, end, power = 2.2)` mengembalikan progres penekanan berakselerasi pangkat, dengan peluncuran halus di bagian awal dan percepatan penempatan di bagian akhir. Semakin besar `power`, semakin tegas tumbukan sebelum kontak.
- `settle(t, damping = 18, freq = 34)` mengembalikan pulsa tumbukan sinusoida teredam setelah momen kontak. Ketika `t <= 0`, mengembalikan 0, cocok untuk ditumpangkan sebagai penurunan kecil saat penempatan atau pantulan balik.
- `mix(a, b, u)` melakukan interpolasi proporsional. Jika rasio melebihi 0–1, interpolasi diperpanjang searah semula.
- `follow(from, to, rate, dt, eps = 0)` mendekati target secara eksponensial berdasarkan detik yang telah berlalu `dt`. Semakin besar `rate` positif, semakin cepat mengikuti. Jika `eps` positif diberikan, saat sisa jarak di bawah nilai tersebut, target dikembalikan langsung untuk memudahkan penghentian pembaruan.
- `TURN` menyatakan satu putaran penuh dalam radian.

Fungsi tidak menyimpan status playback, tidak membuat timer, dan tidak perlu di-unload.
