# VirtualList Daftar virtual

Digunakan bersama `Scroll` untuk merender daftar panjang sesuai area yang terlihat, mendukung baris baru dan baris kisi dengan tinggi sama. Demo ini mencakup sepuluh ribu catatan.

`VirtualList(view, list, estimate, render, grid = false)` mengembalikan `{ init, reveal, unmount }`.

- `view` menerima `scrollView(inner)`, sedangkan `list` adalah elemen yang menampung opsi, biasanya sama dengan `inner`.
- `estimate` adalah perkiraan tinggi setiap baris dalam piksel, tidak termasuk spasi antar kisi. Untuk kisi multi-kolom, teruskan `grid = true`.
- `render(start, end)` memperbarui elemen anak langsung secara sinkron; rentang ini mencakup titik awal tetapi tidak mencakup titik akhir. Saat mengklik, nomor urut lokal perlu ditambah dengan `start`.
- `init(count)` mengatur ulang posisi setelah data berubah. Jika jumlah item paling banyak 32, semua item akan langsung dirender.
- `reveal(index, block)` memposisikan ke item yang ditentukan. Secara default, hanya menggulir sejauh yang diperlukan; Anda juga dapat meneruskan `'center'` untuk menengahkan item.
- `unmount()` menghentikan pendengaran dan mengembalikan gaya placeholder. Elemen anak daftar dikelola oleh pemanggil.
