# Pra-muat modul preload

`preload(loader)` mengembalikan `[load, peek]`. Proses muat hanya bermula apabila `load()` dipanggil buat kali pertama; panggilan serentak bagi modul yang sama berkongsi satu Promise. Selepas kegagalan, panggilan seterusnya akan memuat semula. `peek()` mengembalikan modul yang telah dimuat secara segerak; jika belum selesai, ia mengembalikan `undefined`.

`onIntent(button, load)` melakukan pra-muat apabila penunjuk masuk, ditekan, atau fokus papan kekunci diperoleh, dan mengembalikan fungsi untuk membatalkan pendengaran. Disyorkan untuk hanya melakukan pra-muat modul, kemudian meminta data perniagaan selepas pengguna mengklik, serta menggunakan `lazyView` atau `lazyDialog` untuk memaparkan status menunggu dan percubaan semula.

## Parameter dan eksport

- `loadCached(loader)` mengembalikan satu fungsi pemuatan. Panggilan pertama dan panggilan serentak berkongsi Promise yang sama; selepas berjaya, nilai cache akan dikembalikan secara segerak, dan jika gagal, ia boleh dicuba semula. Sesuai untuk senario yang memerlukan pemasangan komponen yang telah dimuatkan secara segerak.
- `loadOnce(loader)` hanya mengembalikan fungsi muat, sesuai untuk butang dan tetingkap timbul yang tidak memerlukan pembacaan hasil secara segerak. Panggilan serentak berkongsi Promise yang sama dan boleh dicuba semula selepas kegagalan.
- `preload(loader)`: `loader()` mengembalikan Promise atau hasil import modul yang boleh ditunggu. `load()` mengembalikan Promise muat yang dikongsi; jika muat gagal, cache akan diosongkan untuk percubaan seterusnya, manakala `peek()` mengembalikan modul yang telah selesai dimuat.
- `onIntent(el, load)`: Mendengar peristiwa `pointerenter`, `pointerdown`, dan `focus` pada `el` serta memanggil `load()`, dan mengembalikan fungsi untuk membatalkan pendengaran. Ralat muat akan diabaikan semasa pencetusan peristiwa; muat rasmi masih boleh memanggil `load()` sekali lagi dan mengendalikan ralat.
