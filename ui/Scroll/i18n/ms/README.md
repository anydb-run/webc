# Kontena bar skrol tindih virtual dua hujung ringan

Sembunyikan bar skrol asli dan lukis slaid seret terapung pada kedua-dua paksi menegak dan mendatar, serasi dengan Web dan Lynx `scroll-view`。

## Contoh penggunaan

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parameter dan nilai return

- `dom`：nod hos luaran bertinggi atau berlebar tetap
- `axis`：arah skrol, `'v'`（menegak）atau `'h'`（mendatar）
- `cls`：nama kelas gaya tambahan
- Return `[inner, unmount, sync]`：kontena kandungan, fungsi musnah dan fungsi pengiraan saiz semula
