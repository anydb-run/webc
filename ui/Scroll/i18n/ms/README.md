# Bekas skrol tindanan maya ringan

Sembunyikan bar skrol asli dan lukis peluncur terapung yang boleh diseret pada kedua-dua paksi menegak dan mendatar.

## Contoh penggunaan

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parameter dan nilai return

- `dom`：nod hos luaran bertinggi atau berlebar tetap
- `axis`：arah skrol, `'v'`（menegak）atau `'h'`（mendatar）
- `cls`：nama kelas gaya tambahan
- Pulangkan `[inner, sync, unmount]`: wadah kandungan, fungsi pengiraan semula saiz dan fungsi pemusnahan
