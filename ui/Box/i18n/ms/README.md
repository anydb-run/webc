# Tetingkap timbul mod (menyokong topeng, butang tutup dan penutupan Esc)

Tetingkap timbul dipaparkan di tengah halaman, dengan kandungan kad boleh disesuaikan. Klik butang tutup bulat di bawah kad atau lapisan penutup untuk menutup. Apabila beberapa tetingkap timbul bertindih, menekan `Esc` hanya akan menutup tetingkap paling atas.

## Kad terbenam

Panggil `boxCard(cls?)` untuk mencipta kad yang berkongsi rupa dengan tetingkap timbul. Gunakan `$add(dom, card)` untuk memasukkannya ke dalam halaman; kandungan dipasang oleh pihak pemanggil. Kad terbenam tidak mempunyai lapisan penutup, butang tutup, atau pendengar papan kekunci, sesuai untuk pratonton borang.

## Tetingkap timbul yang dipautkan

- [Confirm](https://webc.site/zh/ui/Confirm) menunggu pengesahan pengguna melalui `await Confirm(tajuk, penerangan)`.
- [BoxMd](https://webc.site/zh/ui/BoxMd) memaparkan dokumen Markdown melalui `await BoxMd(url)`.
- [Auth](https://webc.site/zh/ui/Auth) memulakan pengurusan akaun dan, selepas mendaftar kaedah log masuk mengikut keperluan, terus memanggil `await authOpen()`.
- [Captcha](https://webc.site/zh/ui/Captcha) menggunakan `const [, open] = init(load, submit)`, kemudian memanggil `await open()`.
- [I18n](https://webc.site/zh/ui/I18n) dan [Search](https://webc.site/zh/ui/Search) masing-masing menyediakan `i18nOpen` dan `searchOpen`; selepas dipanggil, mengembalikan fungsi penutupan manual.

## Menunggu tindakan pengguna

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Sahkan'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)` memanggil `done()` untuk menandakan kelulusan dan mengembalikan `true`. Lapisan penutup, butang tutup, `Esc`, atau isyarat pembatalan akan mengembalikan `false`. Semasa ditutup, kandungan dinyahpasang dahulu, fokus asal dipulihkan, kemudian penantian ditamatkan.

## Mengurus tetingkap timbul dan hasil

- `boxDialog(render, cls, dom?)` mengembalikan `[result, close]`. Panggil `done(value)` untuk melengkapkan dan mengembalikan hasil perniagaan; apabila `close()` dipanggil untuk menutup, `await result` akan mendapat `false`.
- `boxScope(dialog)` mengembalikan `[open, dismiss]`. `await open(...args)` menunggu hasil. Apabila halaman induk dinyahpasang, panggil `dismiss()` untuk hanya menutup tetingkap timbul yang dibuka pada halaman ini; operasi perniagaan yang telah dihantar akan terus dilaksanakan.

## Mengawal penutupan secara manual

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Kandungan petunjuk')
  $add(card, title)
  return () => {}
})
```

## Penerangan parameter

- Secara lalai, eksport `Box(render, dom?, cls?, onClose?, closable?)` mengembalikan fungsi penutupan manual `close()`.
- `render(card, boxClose)`：Memasang kandungan tetingkap timbul dan boleh mengembalikan penutupan pembersihan
- Kontena sasaran untuk dipasang, secara lalai menggunakan `$root()`
- `cls`: Nama kelas tambahan yang dilampirkan pada nod akar `.Box` (contohnya `Wide` untuk tetingkap timbul yang lebar)
- `onClose`: Panggilan balik pemberitahuan selepas tetingkap timbul ditutup
- `closable`: Sama ada membenarkan penutupan melalui topeng, butang tutup, dan `Esc`; lalai `true`
