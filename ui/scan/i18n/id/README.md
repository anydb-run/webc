# scan pemindaian karakter dan pengescapean

Alat JS murni yang digunakan bersama oleh parser Markdown dan rumus matematika. Impor sesuai kebutuhan; tidak memuat parser, gaya, atau font.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Indeks dihitung berdasarkan kode UTF-16 string JavaScript, dan dapat langsung diteruskan ke `slice`.

- `scanWhile(src, i, match)` mulai dari `i`, mengembalikan posisi pertama di mana `match(kode-karakter)` tidak terpenuhi; jika mencapai akhir, mengembalikan panjang string.
- `skipWs(src, i)` melewati spasi dan tab. `runEnd(src, i, cc)` mulai dari karakter yang sudah cocok, mengembalikan posisi akhir dari deretan karakter identik yang berurutan.
- `pairEnd(src, start, left, right, skip, stop)` mulai dari posisi setelah tanda kurung kiri, mengembalikan posisi tanda kurung kanan yang berpasangan. Mendukung penelusuran bersarang dan pengescapean backslash; jika tanda kurung kanan tidak ditemukan, mengembalikan `-1`. `skip(src, i, cc)` opsional mengembalikan indeks terakhir yang harus dilewati, sedangkan `stop(cc)` memungkinkan penyelesaian lebih awal di tingkat terluar, tetapi jika dipicu dalam konteks bersarang, mengembalikan `-1`.
- `escHtml(text)` mengescape karakter khusus dalam teks HTML.
