# Kad dan Senarai Kaca Kabur Tanpa Sambungan

Kad pautan/operasi bertekstur kaca lut sinar serta senarai grid adaptif; anak panah halus muncul di sebelah kanan semasa dihalatkan dan menyokong penyorotan keadaan aktif。

## Perkara Penting untuk Akses

Apabila memanggil `Card(dom)` untuk memasang komponen, kemudian menggunakan `init(item_li, index?)` untuk memaparkan pautan biasa, pelayar akan mengendalikan laluan. Selepas menghantar `onPick(item, index)`, klikan akan menukar item terpilih terlebih dahulu, kemudian menghantar item asal dan indeksnya kepada fungsi balik untuk aplikasi mengendalikan navigasi. Gunakan `setActive(-1)` untuk menyahaktifkan sorotan, dan panggil `unmount()` apabila meninggalkan halaman.

## Contoh Penggunaan

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'Komponen Salin Satu Klik', '/Copy']], 0)
```

## Parameter dan Eksport

- `Card(dom, onPick?)` mengembalikan `[init, setActive, unmount]`. Setiap item berbentuk `[name, brief, href?]`. Apabila indeks diabaikan dalam `init`, kedudukan pilihan yang masih sah akan dikekalkan.
- Eksport bernama `cardOne(dom, name, brief, href, onTap)`: memasang satu kad dan mengembalikan `unmount()`
- `.Card > .Name` menggunakan susunan flex mengufuk dan membenarkan pembungkusan, memudahkan paparan label status secara bersebelahan di sebelah tajuk
- `.Card.Draft`: variant keadaan draf, menggunakan sempadan nipis bergaris putus-putus warna amber dan latar belakang kaca hangat yang cerah, digunakan untuk membezakan item yang belum diterbitkan dalam mod pembangunan
