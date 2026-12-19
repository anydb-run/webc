# Tunggu konfirmasi pengguna sebelum mengeksekusi operasi

Digunakan untuk operasi yang memerlukan konfirmasi ulang, seperti menyegarkan token atau menghapus catatan. Mengklik tombol konfirmasi mengembalikan `true`; membatalkan, menekan Esc, mengklik lapisan overlay, atau tombol tutup di bawah mengembalikan `false`. Setelah pop-up ditutup dan fokus dikembalikan, pemanggil memutuskan apakah akan memulai permintaan.

```js
if (await Confirm('Segarkan token?')) await refresh()
```

## Beri nama tombol sesuai operasinya

```js
const accepted = await Confirm(
  'Hapus token?',
  'Setelah dihapus, tidak dapat dipulihkan. Aplikasi terkait akan kehilangan hak akses.',
  'Hapus token',
  'Simpan'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` mengembalikan `Promise<boolean>`. Judul wajib diisi; keterangan secara default disembunyikan, dan tombol secara default menampilkan "Konfirmasi" dan "Batal".
- Semua teks ditampilkan sebagai teks biasa. Saat dibuka, fokus berada pada tombol Batal. Gunakan Tab untuk beralih antar tombol, lalu tekan Enter atau Spasi untuk mengeksekusi operasi saat ini.
- Setiap pemanggilan ditunggu secara terpisah. Jika pop-up dibuka secara bertumpuk, Esc hanya membatalkan pop-up paling atas.

## Perbarui teks dan tutup lebih awal

```js
const [result, init, close] = confirmOpen('Hapus token?')
init('Hapus token?', 'Setelah dihapus, tidak dapat dipulihkan.', 'Hapus', 'Simpan')
```

- Panggil `init(title, detail?, accept?, cancel?)` dalam callback `$i18n` halaman untuk memperbarui teks secara in-place sambil mempertahankan fokus. Teks tombol default diperbarui mengikuti bahasa.
- Saat halaman di-unload, panggil `close()` untuk membatalkan konfirmasi kali ini saja; pemanggilan berulang tidak berpengaruh. Nilai yang dikembalikan oleh `await result` sama dengan `await Confirm(...)`.
- Saat menyesuaikan tata letak [Box](https://webc.site/zh/ui/Box), `confirmMount(card, done)` mengembalikan `[init, unmount]`. Mengklik tombol akan memanggil `done(true)` atau `done(false)`, dan penutupan serta pembongkaran dikelola oleh lapisan luar.
