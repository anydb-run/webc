# Komponen carian panel arahan global

Butang carian kaca kabur bulat yang dipadankan dengan panel penapis timbul, menyokong kekunci pintas `/` dan `Cmd+K`, mengemas kini sumber data carian secara automatik tanpa menyegarkan semasa menukar bahasa, pemilihan atas-bawah melalui papan kekunci, serta susun atur adaptif papan kekunci maya pada peranti mudah alih.

## Perkara penting penyambungan

Buka panel untuk terus menaip. Komponen memuatkan modul senarai carian dan data secara serentak; `Load` dipaparkan semasa menunggu, dan anda boleh cuba semula jika gagal. Apabila hasil dipilih, `onPick(item)` menerima entri lengkap, dan aplikasi yang menentukan cara navigasi. Jika mahu membuka panel sekali sahaja, panggil `searchOpen` dan simpan fungsi penutupan yang dikembalikannya.

## Contoh penggunaan

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Jika data berasal daripada kamus komponen, anda boleh memulakannya terus dalam pemanggil balik kamus. Apabila bahasa berubah, panggil semula `init`; panel yang sudah terbuka akan menyegarkan hasil dengan senarai baharu sambil mengekalkan terma carian.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

Apabila menutup halaman, panggil `un_i18n()` dahulu untuk membatalkan langganan luaran, kemudian panggil `unmount()` untuk menutup panel dan melepaskan pintasan papan kekunci.

## Parameter dan eksport

- Panggil `Search(dom, pop_dom, onPick?)` untuk memasang butang carian dan pintasan papan kekunci; ia mengembalikan `[init, unmount]`. Gunakan `init(sourceGet)` untuk menetapkan atau menggantikan fungsi pemuatan.
- Eksport bernama `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`: memaparkan panel carian secara terus dan mengembalikan fungsi penutupan
- `sourceGet(lang, signal)` menerima kod bahasa dan isyarat pembatalan pilihan, lalu mengembalikan tatasusunan entri atau Promise yang diselesaikan kepada tatasusunan tersebut. Setiap entri ialah `[name, brief, href?]`, iaitu nama, ringkasan, dan pautan pilihan. Jika tiada hasil, ia mengembalikan `[]`. Apabila menukar bahasa, menggantikan sumber data, atau menutup panel, isyarat lama akan dibatalkan, dan hasil yang lewat tidak akan menggantikan senarai baharu.
- `onPick(item)` menerima entri lengkap yang dipilih dan tidak perlu mengembalikan sebarang nilai. Komponen akan menutup panel serta-merta selepas memanggilnya.
