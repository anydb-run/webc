# Gulir ke bawah untuk menyembunyikan, gulir ke atas untuk menampilkan

Mendengarkan arah guliran kontainer, dengan ambang batas debouncing untuk memicu status penyembunyian dan penampilan bilah navigasi atau bilah alat mengambang.

## Poin-poin Integrasi

Parameter yang wajib adalah kontainer gulir dan `onChange(hidden, floated)`. `offset` menentukan posisi di mana elemen mulai melayang, sedangkan `delta` menentukan seberapa banyak gulir yang diperlukan untuk mengubah status tampil/sembunyi. Callback hanya dipicu ketika status berubah; saat meninggalkan halaman, panggil fungsi unbind yang dikembalikan.

## Contoh penggunaan

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Parameter dan nilai kembalian

- `scroll_view`: elemen kontainer yang dipantau gulirannya
- `onChange(hide)`: callback perubahan status, mengirimkan `true` saat menyembunyikan dengan menggulir ke bawah, dan `false` saat menampilkan dengan menggulir ke atas
- `offset = 48`: ambang batas keamanan atas, selalu ditampilkan jika jarak guliran tidak melebihi nilai ini
- `delta = 6`: ambang batas langkah debouncing, menyaring getaran kecil untuk menghindari kedipan yang sering
- Mengembalikan fungsi pembersihan `unmount()`, digunakan untuk membatalkan pemantauan guliran
