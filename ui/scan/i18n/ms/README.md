# scan imbasan aksara dan pengelakan

Alat JS tulen yang dikongsi oleh penghurai Markdown dan formula matematik. Import mengikut keperluan, tanpa memuatkan penghurai, gaya atau fon.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Indeks dikira berdasarkan kodem UTF-16 rentetan JavaScript dan boleh dihantar terus kepada `slice`.

- `scanWhile(src, i, match)` bermula dari `i` dan mengembalikan kedudukan pertama yang tidak memenuhi `match(kod aksara)`; apabila sampai ke hujung, ia mengembalikan panjang rentetan.
- `skipWs(src, i)` melangkau ruang dan tab. `runEnd(src, i, cc)` bermula dari aksara yang telah dipadankan dan mengembalikan kedudukan akhir bagi aksara sama yang berterusan.
- `pairEnd(src, start, left, right, skip, stop)` bermula dari kedudukan selepas kurungan kiri dan mengembalikan kedudukan kurungan kanan yang sepadan. Menyokong susunan sarang dan pengelakan dengan garis miring terbalik; jika kurungan kanan tiada, ia mengembalikan `-1`. Parameter sukarela `skip(src, i, cc)` mengembalikan indeks terakhir yang perlu dilangkau, manakala `stop(cc)` membenarkan penamatan awal pada peringkat terluar, tetapi jika dicetuskan dalam susunan sarang, ia mengembalikan `-1`.
- `escHtml(text)` mengelakkan aksara khas dalam teks HTML.
