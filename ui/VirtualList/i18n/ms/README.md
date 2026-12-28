# VirtualList Senarai maya

Digabungkan dengan `Scroll` untuk memaparkan senarai panjang mengikut julat yang kelihatan, menyokong baris baharu dan baris grid sama tinggi. Demonstrasi ini mengandungi sepuluh ribu rekod.

`VirtualList(view, list, estimate, render, grid = false)` mengembalikan `{ init, reveal, unmount }`.

- `view` menerima `scrollView(inner)`, manakala `list` ialah elemen yang memuatkan pilihan, biasanya `inner`.
- `estimate` ialah anggaran ketinggian setiap baris dalam piksel, tidak termasuk jarak grid. Untuk grid berbilang lajur, hantar `grid = true`.
- `render(start, end)` mengemas kini secara segerak anak langsung; julat ini merangkumi titik permulaan tetapi tidak termasuk titik akhir. Apabila mengklik, tambahkan indeks tempatan dengan `start`.
- `init(count)` menetapkan semula kedudukan selepas data berubah. Jika terdapat 32 item atau kurang, kesemuanya dipaparkan secara terus.
- `reveal(index, block)` menavigasi ke item yang ditentukan. Secara lalai, ia hanya menatal sejauh yang diperlukan; anda juga boleh menghantar `'center'` untuk memusatkannya.
- `unmount()` membatalkan pendengaran dan memulihkan gaya pemegang tempat; anak-anak senarai diuruskan oleh pihak yang memanggil.
