# Animasi pemuatan CSS murni

Cukup impor `Load` secara terpisah untuk menampilkan animasi pemuatan melingkar. Jika halaman sudah mengimpor `Lg`, komponen ini akan mewarisi skema warna dan latar belakang kaca dari `Lg`, atau Anda juga dapat mengatur warna lingkaran dengan `--c-load`. Komponen ini secara otomatis menyesuaikan diri dengan pengaturan sistem yang mengurangi efek dinamis, dan diekspor tanpa dependensi JS saat runtime.

## Poin integrasi

Tempatkan node `Load` di area yang sedang menunggu. Saat permintaan dimulai, atur `aria-busy` pada kontainer; setelah selesai, hapus indikator dan kembalikan status tersebut. Gunakan `Load Sm` di dalam tombol, sekaligus atur atribut `disabled` bawaan, dan biarkan pemanggil mengontrol kapan tombol dapat digunakan kembali.

## Contoh penggunaan

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Penjelasan kelas gaya

- `.Load`: Indikator pemuatan cincin default berukuran `24x24px`
- `.Load.Sm`: Indikator ringkas berukuran `16x16px` untuk inline atau tombol
- `.Load.Big`: Indikator pemuatan mencolok berukuran `36x36px`
- `.LoadBox` menampilkan animasi pemuatan di tengah area konten, dengan tinggi minimum default `120px`.
- `.LoadBox.LoadFloat` menampilkan animasi pemuatan di tengah viewport, cocok untuk tahap saat kode modal belum selesai diunduh dan belum ada kontainer modal di halaman. Komponen ini tidak memblokir klik.
