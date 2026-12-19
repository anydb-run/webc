# Komponen butang salin ikon sekali klik (dengan petunjuk gelembung dan set semula automatik)

Apabila diletakkan kursor, paparkan「Salin」。Setelah berjaya ditulis ke papan klip, paparkan「Telah disalin」; jika pelayar menolak penulisan, paparkan「Gagal menyalin」。Amaran akan ditetapkan semula secara automatik selepas dua saat.

## Perkara penting integrasi

Teruskan fungsi yang mendapatkan teks kepada `Copy(dom, textGet)`. Contohnya, untuk menyalin kandungan kotak input, gunakan `Copy(dom, () => input.value)`; nilai semasa hanya dibaca apabila diklik. Tiada keperluan untuk memasang semula apabila teks berubah. Apabila meninggalkan halaman, panggil fungsi nyahpasang yang dikembalikan.

## Gunakan sebagai contoh

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Penerangan parameter

- `dom`：Nod sasaran untuk dipasang
- `textGet()`：Fungsi yang membaca teks yang akan disalin setiap kali diklik, mesti mengembalikan rentetan aksara
- Nilai pulangan: fungsi pembersihan `unmount()`, yang memusnahkan peristiwa, pemasa dan langganan bahasa
