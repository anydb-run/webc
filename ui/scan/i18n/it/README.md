# scan Scansione dei caratteri ed escape

Strumento JS puro condiviso tra il parser Markdown e il parser di formule matematiche. Importa in base alle esigenze: non carica parser, stili o font.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

L'indice è calcolato in base alle code unit UTF-16 della stringa JavaScript e può essere passato direttamente a `slice`.

- `scanWhile(src, i, match)` parte da `i` e restituisce la posizione del primo carattere per cui `match(codice del carattere)` non è soddisfatta; se raggiunge la fine, restituisce la lunghezza della stringa.
- `skipWs(src, i)` salta spazi e tabulazioni. `runEnd(src, i, cc)` parte dal carattere già abbinato e restituisce la posizione finale della sequenza di caratteri identici consecutivi.
- `pairEnd(src, start, left, right, skip, stop)` parte dalla posizione successiva alla parentesi aperta e restituisce la posizione della parentesi chiusa corrispondente. Supporta annidamenti ed escape con backslash; in assenza di parentesi chiusa, restituisce `-1`. Il facoltativo `skip(src, i, cc)` restituisce l'ultimo indice da saltare; `stop(cc)` consente un'interruzione anticipata solo al livello più esterno, mentre se attivata durante un annidamento restituisce `-1`.
- `escHtml(text)` applica l'escape ai caratteri speciali in un testo HTML.
