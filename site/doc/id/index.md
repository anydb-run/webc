# WebC

Komponen web fungsional ultra-minimal, multibahasa di fase kompilasi dengan nol overhead runtime, serta mesin kluster situs statis HTML + dinamis island.

## Desain Inti

- Nol coupling framework runtime: komponen hanya mengekspor fungsi murni `(dom, ...args) => unmount`, menggerakkan DOM native secara langsung melalui primitif `$` berbutiran halus
- Makro `$i18n` di fase kompilasi: pada tahap build, teks multibahasa dikompilasi langsung menjadi paket bahasa berfragmen on-demand dengan slot numerik dan overhead closure yang tersebar
- Rantai distribusi nol dependensi: `webc dl` dan `webc pub` menghasilkan sumber kode komponen yang bebas instalasi npm, dapat langsung diimpor melalui URL ESM browser atau disalin untuk penggunaan lokal
- Prioritas statis, pulau dinamis (SSG + Islands): dokumen inti, navigasi, direktori komponen, dan rumus MathML langsung dihasilkan sebagai HTML semantik lengkap saat build; pencarian, perpindahan bahasa, salin kode, dan sandbox komponen ditingkatkan secara bertahap oleh pulau ringan

> [!TIP]
> Jalankan `bun dev` di terminal untuk pratinjau situs ini secara real-time di `http://127.0.0.1:3000`, mendukung hot reload untuk `.md`, `.pug`, `.nt`.

## Mulai Cepat

```sh
bun dev
bun site --ext .html --preview
```
