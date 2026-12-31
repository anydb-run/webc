# scan Tegenskanning og escaping

Et rent JS-værktøj, der deles mellem Markdown-parsers og parsers til matematikformler. Importeres efter behov uden at indlæse parsers, stiler eller skrifttyper.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Indeks beregnes ud fra UTF-16-kodeenheder i JavaScript-strengen og kan overføres direkte til `slice`.

- `scanWhile(src, i, match)` starter ved `i` og returnerer positionen for det første tegn, der ikke opfylder `match(tegnkode)`. Når scanningen når slutningen, returneres strengens længde.
- `skipWs(src, i)` springer over mellemrum og tabulatorer. `runEnd(src, i, cc)` starter ved det matchede tegn og returnerer slutpositionen for de sammenhængende identiske tegn.
- `pairEnd(src, start, left, right, skip, stop)` starter ét tegn efter venstre parentes og returnerer positionen for den tilhørende højre parentes. Understøtter indlejring og escaping med backslash; hvis der mangler en højre parentes, returneres `-1`. Den valgfrie `skip(src, i, cc)` returnerer det sidste indeks, der skal springes over, mens `stop(cc)` tillader en tidlig afslutning på det yderste niveau og returnerer `-1`, hvis den udløses i en indlejring.
- `escHtml(text)` undslår specialtegn i HTML-tekst.
