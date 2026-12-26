# Avatar bulat

Jalankan `webc add Avatar`. Tampilkan avatar di daftar akun atau profil, gambar dipotong menjadi bentuk bulat dari bagian tengah.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` memasang gambar dan mengembalikan fungsi unmount. Jika sudah ada nama panggilan di samping gambar, teks pengganti diabaikan.
- Tidak perlu memasang jika tidak ada alamat avatar. Jika gambar gagal dimuat, komponen akan menghapus dirinya sendiri tanpa menampilkan huruf awal, gambar placeholder, atau gambar rusak.
- Avatar statis dapat menggunakan ekspor bernama `avatarClass(dom, cls, alt?)`. Atur `background-image: url('./svg/sunset.svg')` pada `.Avatar.Sunset`, lalu panggil `avatarClass(host, 'Sunset', 'Mira')`. Nilai yang dikembalikan juga merupakan fungsi unmount.
- Diameter default adalah 40 piksel. Ukuran dapat disesuaikan dengan mengatur `--avatar-size` pada kontainer. Panggil `unmount()` saat meninggalkan halaman.

[Auth](https://webc.site/zh/ui/Auth) menggunakan alamat avatar opsional dari daftar akun. Avatar terletak di akhir baris akun. Avatar akun yang sudah keluar menggunakan filter grayscale, sedangkan akun lain tetap mempertahankan warna aslinya.
