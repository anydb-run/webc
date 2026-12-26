# Avatar bulat

Jalankan `webc add Avatar`. Paparkan avatar dalam senarai akaun atau profil; imej akan dipotong menjadi bulat dengan pusat sebagai rujukan.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` memuatkan imej dan mengembalikan fungsi nyahpasang. Jika nama samaran sudah wujud di sebelah imej, teks ganti akan ditinggalkan.
- Jika tiada alamat avatar, tiada pemuatan diperlukan. Jika pemuatan imej gagal, komponen akan dialih keluar secara automatik tanpa memaparkan huruf pertama, imej tempat letak, atau imej rosak.
- Avatar statik boleh dieksport dengan nama menggunakan `avatarClass(dom, cls, alt?)`. Tetapkan `background-image: url('./svg/sunset.svg')` pada `.Avatar.Sunset`, kemudian panggil `avatarClass(host, 'Sunset', 'Mira')`. Nilai pulangan juga merupakan fungsi nyahpasang.
- Diameter lalai ialah 40 piksel; saiz boleh dilaraskan dengan menetapkan `--avatar-size` pada bekas. Panggil `unmount()` apabila meninggalkan halaman.

[Auth](https://webc.site/zh/ui/Auth) menggunakan alamat avatar pilihan daripada senarai akaun. Avatar diletakkan di hujung baris akaun. Avatar bagi akaun yang telah log keluar menggunakan penapis kelabu, manakala akaun lain mengekalkan warna asal.
