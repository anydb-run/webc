# scan Zeichen-Scan und Escape

Ein reines JS-Tool, das von den Parseern für Markdown und mathematische Formeln gemeinsam genutzt wird. Nach Bedarf importieren – Parser, Styles oder Schriftarten werden nicht geladen.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Indizes werden anhand der UTF-16-Codes von JavaScript-Strings berechnet und können direkt an `slice` übergeben werden.

- `scanWhile(src, i, match)` beginnt bei `i` und gibt die Position des ersten Zeichens zurück, für das `match(Zeichencode)` nicht erfüllt ist; am Ende des Strings wird dessen Länge zurückgegeben.
- `skipWs(src, i)` überspringt Leerzeichen und Tabulatoren. `runEnd(src, i, cc)` beginnt beim bereits passenden Zeichen und gibt die Endposition der Folge identischer Zeichen zurück.
- `pairEnd(src, start, left, right, skip, stop)` beginnt an der Position nach der linken Klammer und gibt die Position der passenden rechten Klammer zurück. Verschachtelungen und Backslash-Escapes werden unterstützt; bei fehlender rechter Klammer wird `-1` zurückgegeben. Der optionale `skip(src, i, cc)` liefert den letzten zu überspringenden Index; `stop(cc)` erlaubt im äußersten Bereich ein vorzeitiges Beenden und löst in verschachtelten Bereichen `-1` aus.
- `escHtml(text)` escaptet Sonderzeichen im HTML-Text.
