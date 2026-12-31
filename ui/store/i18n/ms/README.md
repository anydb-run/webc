# Baca tulis kunci-nilai persisten setempat

Membungkus baca tulis rentetan `localStorage` pelayar dengan selamat, serasi dengan SSR atau persekitaran tanpa kebenaran storan.

## Perkara Penting Akses

Hantar kunci storan dan rentetan nilai yang bukan kosong. `storeRead(key)` akan mengembalikan rentetan kosong jika tiada rekod atau storan tidak tersedia. Apabila data berstruktur perlu disimpan, pihak pemanggil perlu memilih kaedah pengekodan. Komponen yang berbeza harus menggunakan kunci yang berasingan untuk mengelakkan keutamaan antara satu sama lain ditindih.

## Contoh penggunaan

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Antara muka yang dieksport

- `storeRead(key)`: Membaca nilai rentetan bagi sesuatu kunci; mengembalikan rentetan kosong jika tiada persekitaran storan atau nilainya kosong
- `storeWrite(key, val)`: Menulis nilai rentetan bagi sesuatu kunci; dilangkau secara senyap jika `key` kosong atau persekitaran tidak menyokongnya
