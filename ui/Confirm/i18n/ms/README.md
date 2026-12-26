# Tunggu pengesahan pengguna sebelum melaksanakan operasi

Digunakan untuk operasi yang memerlukan pengesahan semula, seperti menyegarkan token atau memadam rekod. Klik Sahkan akan mengembalikan `true`; Batal, tekan Esc, klik lapisan penutup atau butang tutup di bawah akan mengembalikan `false`. Selepas tetingkap timbul ditutup dan fokus asal dipulihkan, pihak pemanggil akan menentukan sama ada untuk memulakan permintaan.

```js
if (await Confirm('Segarkan token?')) await refresh()
```

## Namakan butang mengikut operasi

```js
const accepted = await Confirm(
  'Padam token?',
  'Selepas dipadam, ia tidak dapat dipulihkan. Aplikasi berkaitan akan kehilangan kebenaran akses.',
  'Padam token',
  'Kekalkan'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` mengembalikan `Promise<boolean>`. Tajuk wajib diisi; keterangan disembunyikan secara lalai; butang secara lalai memaparkan "Sahkan" dan "Batal".
- Semua teks dipaparkan sebagai teks biasa. Apabila dibuka, fokus berada pada butang Batal; tekan Tab untuk menukar butang, dan tekan Enter atau Space untuk melaksanakan operasi semasa.
- Setiap panggilan ditunggu secara berasingan. Apabila dibuka secara bertindan, Esc hanya membatalkan lapisan teratas.

## Kemas kini teks dan tutup lebih awal

```js
const [result, init, close] = confirmOpen('Padam token?')
init('Padam token?', 'Selepas dipadam, ia tidak dapat dipulihkan.', 'Padam', 'Kekalkan')
```

- Panggil `init(title, detail?, accept?, cancel?)` dalam fungsi balik `$i18n` halaman untuk mengemas kini teks di tempat sambil mengekalkan fokus. Teks butang lalai dikemas kini mengikut bahasa.
- Apabila halaman dinyahmuat, panggil `close()` untuk hanya membatalkan pengesahan kali ini; panggilan berulang tidak memberi kesan. Nilai pulangan `await result` adalah sama dengan `await Confirm(...)`。
- Apabila menyesuaikan susun atur [Box](https://webc.site/zh/ui/Box) secara custom, `confirmMount(card, done)` mengembalikan `[init, unmount]`. Mengklik butang akan memanggil `done(true)` atau `done(false)`; penutupan dan penyahmuatan diuruskan oleh lapisan luar.
