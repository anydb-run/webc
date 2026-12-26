# Kotak modal pop-up (mendukung overlay, tombol tutup, dan penutupan dengan Esc)

Jendela pop-up ditampilkan di tengah, dengan konten kartu yang dapat disesuaikan. Klik tombol tutup berbentuk lingkaran di bawah kartu atau area penutup untuk menutupnya. Saat beberapa jendela pop-up ditumpuk, menekan `Esc` hanya akan menutup lapisan teratas.

## Kartu yang disematkan

Panggil `boxCard(cls?)` untuk membuat kartu dengan tampilan yang sama dengan jendela pop-up. Gunakan `$add(dom, card)` untuk menyisipkannya ke halaman; konten dipasang oleh pemanggil. Kartu yang disematkan tidak memiliki area penutup, tombol tutup, maupun pendengaran keyboard, sehingga cocok untuk pratinjau formulir.

## Jendela pop-up yang sudah terikat

- [Confirm](https://webc.site/zh/ui/Confirm) menunggu konfirmasi pengguna melalui `await Confirm(judul, penjelasan)`.
- [BoxMd](https://webc.site/zh/ui/BoxMd) menampilkan dokumen Markdown melalui `await BoxMd(url)`.
- [Auth](https://webc.site/zh/ui/Auth) menginisialisasi manajemen akun dan, setelah mendaftar metode login sesuai kebutuhan, langsung memanggil `await authOpen()`.
- [Captcha](https://webc.site/zh/ui/Captcha) menggunakan `const [, open] = init(load, submit)`, lalu memanggil `await open()`.
- [I18n](https://webc.site/zh/ui/I18n) dan [Search](https://webc.site/zh/ui/Search) masing-masing menyediakan `i18nOpen` dan `searchOpen`, yang setelah dipanggil mengembalikan fungsi penutup manual.

## Menunggu interaksi pengguna

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Konfirmasi'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)` memanggil `done()` untuk menandakan persetujuan dan mengembalikan `true`. Area penutup, tombol tutup, tombol Esc, atau sinyal pembatalan akan mengembalikan `false`. Saat ditutup, konten dilepas terlebih dahulu, fokus asli dipulihkan, baru kemudian penantian diakhiri.

## Mengelola jendela pop-up dan hasilnya

- `boxDialog(render, cls, dom?)` mengembalikan `[result, close]`. Panggil `done(value)` untuk menyelesaikan dan mengembalikan hasil bisnis; saat `close()` dipanggil, `await result` akan menghasilkan `false`.
- `boxScope(dialog)` mengembalikan `[open, dismiss]`. Panggil `await open(...args)` untuk menunggu hasilnya. Saat halaman terkait dilepas, panggil `dismiss()` hanya untuk menutup jendela pop-up yang dibuka di halaman tersebut; operasi bisnis yang sudah dikirim tetap dilanjutkan.

## Mengontrol penutupan secara manual

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Isi notifikasi')
  $add(card, title)
  return () => {}
})
```

## Deskripsi parameter

- Secara default diekspor `Box(render, dom?, cls?, onClose?, closable?)` yang mengembalikan fungsi penutup manual `close()`.
- `render(card, boxClose)`: Memuat konten pop-up dan dapat mengembalikan closure untuk pembersihan
- `dom`: Kontainer target untuk pemuatan, secara default menggunakan `$root()`
- `cls`: Kelas tambahan yang ditambahkan ke node akar `.Box` (misalnya `Wide` untuk pop-up lebar)
- `onClose`: Callback pemberitahuan setelah pop-up ditutup
- `closable`：Menentukan apakah penutupan lewat overlay, tombol tutup, dan `Esc` diizinkan, default `true`
