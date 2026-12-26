# Menu tautan eksternal di bilah atas

Tempatkan platform hosting kode, akun media sosial, atau tautan eksternal lainnya di dalam satu tombol. Setiap tautan terbuka di tab baru; Anda juga dapat menyalin alamat melalui menu klik kanan browser.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` menampilkan tautan sesuai urutan yang dimasukkan. Setiap item berbentuk `[nama_kunci, alamat]`. Pastikan yang dimasukkan adalah alamat HTTP atau HTTPS yang tepercaya.
- Daftar kosong tidak menampilkan tombol. Jika hanya ada satu item, klik ikon untuk langsung membuka tautan. Jika ada beberapa item, klik tombol atau tekan tombol panah atas/bawah untuk membuka menu, lalu gunakan tombol panah untuk memilih dan tekan Enter untuk membuka. Tekan Esc untuk menutup menu dan mengembalikan fokus ke tombol.
- `github` dan `atomgit` sudah dilengkapi ikon dan nama platform bawaan. Kunci lainnya secara default menampilkan ikon rantai dan nama kunci. Nama kunci juga merupakan nama kelas CSS untuk tautan; Anda dapat mengatur `--link-icon: url('./svg/bsky.svg')` dengan `:is(.LinkMenu.bsky, .LinkMenu .bsky)`.
- Anda dapat memanggil `init(nama_menu, daftar_nama_tautan)` dalam fungsi balik `$i18n` untuk memperbarui nama sesuai urutan semula sambil mempertahankan fokus. Jika daftar nama dilewatkan, nama default akan digunakan. Untuk satu tautan, item pertama dalam daftar digunakan sebagai nama tombol.
- `unmount()` menutup menu, menghapus node dan listener, serta dapat dipanggil berulang kali.
