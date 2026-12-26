# Bar kemajuan penyegaran atas yang muncul dengan lengah (menyokong idempotensi single dan kiraan serentak)

Memaparkan bar kemajuan pemuatan yang muncul dengan lengah di bahagian atas tetingkap paparan. Lengah lalai ialah 200 milisaat untuk mengelakkan kelipan akibat permintaan pantas; beberapa panggilan serentak akan digabungkan secara automatik menjadi satu bar kemajuan yang sama.

## Titik utama penyepaduan

Tugasan asinkron tunggal boleh diserahkan terus kepada `barRun(fn)`; pengiraan masa akan berhenti sama ada laksanaan berakhir atau ralat dilemparkan. Semasa penyepaduan manual, setiap kali `barStart()` dipanggil, anda perlu menyimpan `done` anda sendiri. Contohnya, serahkan `() => barStart()` kepada `setOnStart` [penyahala](https://webc.site/zh/ui/router); penyahala akan memanggilnya apabila navigasi semasa berakhir.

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

## Parameter dan eksport

- `barStart(delay_ms = 200, host = null)`: Memulakan kiraan pemuatan sekali dan mengembalikan fungsi penamat `done()` yang idempoten; panggilan berulang kepada `done()` adalah selamat
- `barRun(fn, delay_ms = 200, host = null)`: Membungkus tugas asinkron untuk memulakan dan menghentikan bar kemajuan secara automatik serta mengembalikan hasil tugas
- `barDone(host)`: Memaksa penyelesaian dan membersihkan bar kemajuan pada hos yang ditentukan
- `delay_ms`: Tempoh lengah dalam milisaat sebelum bar muncul; `0` bermaksud paparan serta-merta
- `host`: Nod bekas pemasangan; lalai ialah `document.body`
- Eksport lalai adalah sama dengan `barStart`
