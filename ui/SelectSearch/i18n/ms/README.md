# Kotak juntai bawah pilihan tunggal yang menyokong carian mengikut nama, kod ringkas dan alias

Masukkan kata kunci untuk menapis pilihan, gunakan kekunci anak panah dan Enter untuk mengesahkan, atau klik dengan tetikus atau sentuhan skrin. Esc untuk membatalkan penyuntingan dan memulihkan pilihan asal. Apabila meninggalkan kotak input, kandungan yang sepadan sepenuhnya akan disahkan secara automatik. Lapisan terapung menggunakan [dropPanel](https://webc.site/zh/ui/dropPanel) untuk penempatan, senarai panjang menggunakan semula bar skrol maya [Scroll](https://webc.site/zh/ui/Scroll), dan ketinggiannya diselaraskan mengikut kandungan selepas penapisan.

```js
const city = SelectSearch(form)
city.init('Bandar', [['tokyo', 'Tokyo'], ['paris', 'Paris']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Lapangan Terbang', [
  ['pudong', 'Shanghai Pudong', 'PVG', ['Shanghai', 'Pudong']],
  ['haneda', 'Tokyo Haneda', 'HND', ['Tokyo', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` dipasang dalam `dom`. Apabila pengguna mengesahkan pilihan baharu, `onChange(value)` dipanggil. Lapisan terapung secara lalai mempunyai lebar yang sama dengan kotak input, atau anda boleh menghantar bar borang gabungan sebagai elemen penjajaran.
- `init(label, item_li, value?)` mengemas kini label dan pilihan di tempat. Setiap item ialah `[nilai unik, nama, kod ringkas?, senarai alias?]`, dengan semua medan menggunakan rentetan, dan senarai alias ialah tatasusunan rentetan. Nama menyokong padanan separa, manakala kod ringkas dan alias menyokong padanan awalan. Apabila kod ringkas ditetapkan, ia akan dipaparkan selepas dipilih, dan nama akan terapung di atasnya.
- Apabila `value` ditinggalkan, pilihan semasa dikekalkan; apabila tidak sah, item pertama dipilih. Senarai kosong akan melumpuhkan kotak input. Semasa mengemas kini senarai, kata kunci yang sedang ditaip akan dikekalkan.
- `input` ialah kotak input asli. `getVal()` mengembalikan nilai yang telah disahkan; apabila senarai kosong, ia mengembalikan rentetan kosong. `isEditing()` menunjukkan sama ada terdapat input yang belum disahkan.
- `setVal(value, notify = false)` menetapkan pilihan, secara lalai tidak mencetuskan panggilan balik. Nilai yang tidak wujud akan diabaikan.
- `unmount()` menutup lapisan terapung dan membersihkan nod, pendengar, serta langganan bahasa.
