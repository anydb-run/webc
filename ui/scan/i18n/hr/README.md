# scan skeniranje znakova i eskapiranje

Čisti JS-alat koji koriste Markdown i parser matematičkih formula. Uvozite ga po potrebi; ne učitava parse, stilove ni fontove.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Indeksi se izračunavaju prema UTF-16 kodnim elementima JavaScriptovih nizova i mogu se izravno proslijediti funkciji `slice`.

- `scanWhile(src, i, match)` kreće od `i` i vraća prvu poziciju na kojoj znak ne zadovoljava uvjet `match(kod_znaka)`; ako dođe do kraja, vraća duljinu niza.
- `skipWs(src, i)` preskaže razmake i tabove. `runEnd(src, i, cc)` kreće od već podudarenog znaka i vraća krajnju poziciju uzastopnih jednakih znakova.
- `pairEnd(src, start, left, right, skip, stop)` kreće od pozicije odmah nakon lijevog zagrade i vraća poziciju odgovarajuće desne zagrade. Podržava ugniježđivanje i eskapiranje nazadnom kosi; ako desna zagrada nedostaje, vraća `-1`. Opcionalna funkcija `skip(src, i, cc)` vraća posljednji indeks koji treba preskočiti, dok `stop(cc)` dopušta prijevremeni završetak na najvišoj razini, a ako se potakne u ugniježđenom kontekstu, vraća `-1`.
- `escHtml(text)` eskapira posebne znakove u HTML tekstu.
