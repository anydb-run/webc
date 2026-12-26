# Menu Pautan Luar Bar Atas

Letakkan platform pengehosan kod, akaun media sosial atau pautan luar lain dalam satu butang yang sama. Setiap pautan dibuka dalam tab baharu, dan anda juga boleh menyalin alamatnya melalui menu klik kanan pelayar.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` memaparkan pautan mengikut urutan yang dihantar. Setiap item ialah `[nama kunci, alamat]`; sila hantar alamat HTTP atau HTTPS yang boleh dipercayai.
- Senarai kosong tidak memaparkan butang. Jika hanya terdapat satu item, klik ikon untuk terus membuka pautan. Jika terdapat beberapa item, klik butang atau tekan kekunci anak panah atas/bawah untuk mengembangkan menu, kemudian gunakan kekunci anak panah untuk memilih dan tekan Enter untuk membuka. Tekan Esc untuk menutup menu dan mengembalikan fokus kepada butang.
- `github` dan `atomgit` disertakan dengan ikon dan nama platform masing-masing. Kunci lain memaparkan ikon pautan dan nama kunci secara lalai. Nama kunci juga merupakan nama kelas CSS bagi pautan tersebut; anda boleh menetapkan `--link-icon: url('./svg/bsky.svg')` menggunakan `:is(.LinkMenu.bsky, .LinkMenu .bsky)`.
- Anda boleh memanggil `init(nama menu, senarai nama pautan)` dalam fungsi balik `$i18n` untuk mengemas kini nama mengikut urutan asal sambil mengekalkan fokus. Jika senarai nama ditinggalkan, nama lalai akan digunakan. Untuk satu pautan sahaja, item pertama dalam senarai digunakan sebagai nama butang.
- `unmount()` menutup menu, membuang nod dan pendengar; ia boleh dipanggil berulang kali.
