# Tampilkan lapisan pop-up di dekat tombol pemicu dan kelola waktu penutupannya

Diferse untuk Select, SelectSearch, DropMenu, dan InputDate. Dipadukan dengan gaya LgPanel dari Lg untuk menyatukan bingkai, sudut membulat, latar belakang, dan bayangan. Lapisan pop-up menggunakan lapisan atas peramban agar tidak terpotong oleh kontainer gulir. Pihak pemanggil bertanggung jawab atas konten, peran, peristiwa pemicu, dan fokus setelah dibuka.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root` berisi tombol pemicu `trigger` dan lapisan pop-up `menu`. Parameter keempat dapat menentukan elemen penentu posisi; secara default menggunakan tombol.
- Parameter kelima `fit(menu, width, height)` dapat menyesuaikan ukuran kisi berdasarkan lebar baris luar dan tinggi yang tersedia, dengan prioritas tampilan di bagian atas.
- `isOpen()` memeriksa status. `aria-expanded` pada elemen pemicu menunjukkan status terbuka; gaya lapisan pop-up dapat dipilih menggunakan `:popover-open`. `position()` memposisikan ulang setelah konten berubah.
- `close()` menutup lapisan; `dismiss()` mengembalikan fokus ke tombol sekaligus. Menekan Esc sama dengan `dismiss()`. Lapisan ditutup saat diklik di luar, fokus berpindah keluar, baris luar digulir, atau ukuran jendela diubah.
- `unmount()` menutup lapisan dan membersihkan pendengar; node dihapus oleh pihak pemanggil.
