# Prapemuatan Modul preload

`preload(loader)` mengembalikan `[load, peek]`. Pemanggilan pertama `load()` barulah memulai pemuatan; pemanggilan konkuren untuk modul yang sama berbagi satu Promise. Jika gagal, pemanggilan berikutnya akan memuat ulang. `peek()` secara sinkron mengembalikan modul yang sudah dimuat; jika belum selesai, mengembalikan `undefined`.

`onIntent(button, load)` melakukan prapemuatan saat kursor masuk, ditekan, atau fokus keyboard, lalu mengembalikan fungsi untuk menghentikan pendengaran. Disarankan hanya melakukan prapemuatan modul; setelah pengguna mengklik, baru meminta data bisnis, dan gunakan `lazyView` atau `lazyDialog` untuk menampilkan status menunggu dan coba ulang.

## Parameter dan Ekspor

- `loadCached(loader)` mengembalikan sebuah fungsi pemuat. Panggilan pertama dan panggilan konkuren akan berbagi Promise yang sama. Jika berhasil, nilai yang sudah disimpan di cache akan langsung dikembalikan secara sinkron; jika gagal, proses dapat diulang. Cocok untuk skenario yang memerlukan pemasangan komponen yang sudah dimuat secara sinkron.
- `loadOnce(loader)` hanya mengembalikan fungsi pemuatan, cocok untuk tombol dan pop-up yang tidak memerlukan pembacaan hasil secara sinkron. Pemanggilan konkuren berbagi Promise yang sama; jika gagal, dapat dicoba lagi.
- `preload(loader)`: `loader()` mengembalikan Promise atau hasil impor modul yang dapat ditunggu. `load()` mengembalikan Promise pemuatan yang dibagikan; jika pemuatan gagal, cache dihapus agar dapat dicoba lagi, sedangkan `peek()` mengembalikan modul yang sudah selesai.
- `onIntent(el, load)`: mendengarkan peristiwa `pointerenter`, `pointerdown`, dan `focus` pada `el` lalu memanggil `load()`, serta mengembalikan fungsi untuk menghentikan pendengaran. Saat peristiwa terpicu, kesalahan pemuatan diabaikan; pemuatan resmi tetap dapat memanggil `load()` lagi dan menangani kesalahan.
