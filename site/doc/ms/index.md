# WebC

Komponen Web fungsian minimalis, pelbagai bahasa tanpa kos masa jalanan pada peringkat kompilasi, serta enjin kelompok tapak statik HTML + pulau dinamik.

## Reka bentuk teras

- Tiada gandingan rangka kerja masa jalanan: komponen hanya mengeksport fungsi tulen `(dom, ...args) => unmount`, memacu DOM asli secara langsung melalui primitif `$` berbutiran halus
- Makro `$i18n` peringkat kompilasi: semasa peringkat binaan, teks pelbagai bahasa dikompilasi terus menjadi slot berangka dan pek bahasa bersegmen atas permintaan tanpa kos penutupan berselerak
- Rantaian pengedaran tanpa kebergantungan: `webc dl` dan `webc pub` menjana kod sumber komponen yang tidak memerlukan pemasangan npm, boleh diimport terus melalui URL ESM pelayar atau disalin secara setempat untuk digunakan
- Keutamaan statik, pulau dinamik (SSG + Islands): dokumen teras, navigasi, direktori komponen dan rumus MathML dijana terus sebagai HTML semantik lengkap semasa binaan; carian, penukaran bahasa, penyalinan kod dan kotak pasir komponen dipertingkatkan secara progresif oleh pulau ringan

> [!TIP]
> Jalankan `bun dev` dalam terminal untuk pratonton tapak ini secara langsung di `http://127.0.0.1:3000`, dengan sokongan kemas kini panas untuk `.md`, `.pug`, dan `.nt`.

## Permulaan pantas

```sh
bun dev
bun site --ext .html --preview
```
