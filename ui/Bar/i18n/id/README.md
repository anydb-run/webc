# Bilah kemajuan penyegaran atas yang muncul dengan penundaan (mendukung idempotensi singleton dan penghitungan konkuren)

Menampilkan bilah kemajuan pemuatan yang muncul dengan penundaan di bagian atas viewport, dengan penundaan default 200 milidetik untuk menghindari kedipan akibat permintaan cepat; beberapa panggilan konkuren secara otomatis digabungkan menjadi satu bilah kemajuan yang sama.

## Poin-poin Integrasi

Satu tugas asinkron dapat langsung diserahkan ke `barRun(fn)`; penghitungan waktu akan berhenti saat eksekusi selesai atau terjadi error. Saat integrasi manual, setiap kali `barStart()` dipanggil, Anda perlu menyimpan `done`-nya sendiri. Misalnya, serahkan `() => barStart()` ke `setOnStart` dari [router](https://webc.site/zh/ui/router); router akan memanggilnya saat navigasi ini berakhir.

## Contoh penggunaan

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Parameter dan ekspor

- `barStart(delay_ms = 200, host = null)`: Memulai penghitungan pemuatan sekali dan mengembalikan fungsi `done()` idempoten untuk mengakhirinya; memanggil `done()` berulang kali tetap aman
- `barRun(fn, delay_ms = 200, host = null)`: Membungkus tugas asinkron untuk secara otomatis memulai dan menghentikan bilah kemajuan, lalu mengembalikan hasil tugas
- `barDone(host)`: Memaksa penyelesaian dan menghapus bilah kemajuan pada host yang ditentukan
- `delay_ms`: Jumlah milidetik penundaan sebelum muncul; `0` berarti muncul segera
- `host`: Node kontainer tempat bilah dipasang, defaultnya `document.body`
- Ekspor default sama dengan `barStart`
