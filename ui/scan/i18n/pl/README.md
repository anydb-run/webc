# scan Skanowanie znaków i escapowanie

Czyste narzędzie JS współdzielone przez parser Markdown i parser formuł matematycznych. Importowane na żądanie — nie ładuje parsera, stylów ani czcionek.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Indeksy są obliczane jako kody UTF-16 ciągu JavaScript i mogą być bezpośrednio przekazywane do `slice`.

- `scanWhile(src, i, match)` zaczyna od `i` i zwraca pozycję pierwszego znaku, dla którego `match(kod_znaku)` zwraca fałsz; przy dotarciu do końca zwraca długość ciągu.
- `skipWs(src, i)` pomija spacje i tabulatory. `runEnd(src, i, cc)` zaczyna od już dopasowanego znaku i zwraca pozycję końca sekwencji identycznych znaków.
- `pairEnd(src, start, left, right, skip, stop)` zaczyna od pozycji następnej po lewym nawiasie i zwraca pozycję dopasowanego prawego nawiasu. Obsługuje zagnieżdżanie i escapowanie ukośnikiem wstecznym; w przypadku braku prawego nawiasu zwraca `-1`. Opcjonalna funkcja `skip(src, i, cc)` zwraca ostatni indeks do pominięcia; `stop(cc)` pozwala na wcześniejsze zakończenie na najwyższym poziomie, a przy wywołaniu na głębszym poziomie zwraca `-1`.
- `escHtml(text)` escapuje specjalne znaki w tekście HTML.
