# Bekas skrol tindanan maya ringan

Sembunyikan bar skrol asli dan lukis peluncur terapung yang boleh diseret pada kedua-dua paksi menegak dan mendatar.

## Perkara Penting Penyambungan

Mula-mula, sediakan ruang tinggi atau lebar yang boleh diskrol untuk hos, kemudian lampirkan kandungan anak kepada `inner` yang dikembalikan. Selepas penyisipan atau pemadaman kandungan secara asinkron, atau setelah kandungan beralih daripada tersembunyi kepada kelihatan, panggil `sync()` untuk mengemas kini palang skrol. Semasa nyahpasang, bersihkan kandungan anak dahulu, kemudian panggil `unmount()`.

## Contoh penggunaan

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parameter dan nilai return

- `dom`：nod hos luaran bertinggi atau berlebar tetap
- `axis`：arah skrol, `'v'`（menegak）atau `'h'`（mendatar）
- `cls` ialah nama kelas gaya tambahan. Untuk senarai menegak berketiadaan tidak tetap seperti kotak runtuh, gunakan `Scroll(container, 'v', 'Fit')` dan tetapkan `max-height` pada nod akar komponen skrol `.Scroll.V.Fit`. Apabila kandungan sedikit, ketinggiannya mengecut mengikut kandungan; apabila melebihi had atas, ruang diperuntukkan secara automatik untuk palang skrol.
- Pulangkan `[inner, sync, unmount]`: wadah kandungan, fungsi pengiraan semula saiz dan fungsi pemusnahan
- Apabila perlu memantau skrol, penentuan kedudukan, atau penetapan semula, gunakan eksport bernama `scrollView(inner)` untuk mendapatkan nod skrol sebenar.
