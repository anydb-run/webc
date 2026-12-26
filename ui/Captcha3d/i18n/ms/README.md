---
publish: false
---

# UFO Kristal dan Pesawat Pejuang Lintasan Busur

Permainan indie memaparkan lima UFO. Seret pesawat pejuang untuk membidas, tahan untuk menembak. Setiap kali mengenaikan, satu petak tenaga akan ditolak dan UFO akan mengelak secara melintang.

```js
const game = Captcha3d(stage, field, onBreak, onExpire)
game.setActive(false)
game.drop()
```

- `field` ialah data 5761 bait yang dijana oleh hujung penjelajah soalan, mengandungi fasa awal pergerakan dan kecerahan corak yang disimpan secara silang. Komponen tidak mengakses jawapan betul, petinjau, atau rangkaian.
- `onBreak(commands, input, x, y)` menerima rekod operasi, jenis input, dan lokasi pecah. Sistem koordinat ialah 1000 × 1200. Saat tamat akan mencetuskan `onExpire()`. Kedua-dua hasil hanya mencetuskan salah satu.
- `setActive(false)` membebaskan kekunci dan berhenti melukis, masa terus mengalir. Nyahpasang menggunakan `drop()`.
- WebGPU mengendalikan nebula, pantulan kristal, dan cangkang UFO. Pada keadaan pengurangan kesan dinamik, kehilangan peranti, atau ketiadaan WebGPU, UFO satai, corak, dan operasi yang sama akan dikekalkan.
- Teks disediakan oleh kamus komponen. Rel gelongsor dan penerangan dikongsi oleh titik tengah mengufuk yang sama; apabila bahasa ditukar, teks, nama aksesibiliti, dan nombor kiraan detik dikemas kini di tempat asal.
