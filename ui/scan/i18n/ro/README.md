# scan Scanarea de caractere și escaparea

Instrument pur JS, partajat între parserul Markdown și cel pentru formule matematice. Se importă la cerere; nu încarcă parserul, stilurile sau fonturile.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Indicii se calculează pe baza unităților UTF-16 ale șirurilor JavaScript și pot fi transmiși direct către `slice`.

- `scanWhile(src, i, match)` pornește de la `i` și returnează prima poziție la care `match(codul_caracterului)` nu este satisfăcut; la atins sfârșitul șirului, returnează lungimea acestuia.
- `skipWs(src, i)` sare peste spații și tab-uri. `runEnd(src, i, cc)` pornește de la caracterul deja corespunzător și returnează poziția finală a secvenței consecutive de caractere identice.
- `pairEnd(src, start, left, right, skip, stop)` pornește de la poziția imediat următoare parantezei stângi și returnează poziția parantezei drepte corespunzătoare. Suportă imbricarea și escaparea cu backslash; dacă lipsește paranteza dreaptă, returnează `-1`. Funcția opțională `skip(src, i, cc)` returnează ultimul indice care trebuie sărit, iar `stop(cc)` permite încheierea anticipată la nivelul cel mai extern; dacă este declanșată în interiorul unei imbricări, returnează `-1`.
- `escHtml(text)` escapează caracterele speciale dintr-un text HTML.
