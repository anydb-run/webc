# scan  Scan de caractères et échappement

Outil JS pur partagé entre l'analyseur Markdown et l'analyseur de formules mathématiques. Importez-le uniquement si nécessaire ; aucun analyseur, style ni police n'est chargé.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

L'indice est calculé en unités UTF-16 de la chaîne JavaScript et peut être directement passé à `slice`.

- `scanWhile(src, i, match)` commence à partir de `i` et renvoie la position du premier caractère ne satisfaisant pas `match(code du caractère)` ; en atteignant la fin, il renvoie la longueur de la chaîne.
- `skipWs(src, i)` ignore les espaces et les tabulations. `runEnd(src, i, cc)` commence à partir du caractère déjà apparié et renvoie la position de fin des caractères identiques consécutifs.
- `pairEnd(src, start, left, right, skip, stop)` démarre à la position immédiatement après la parenthèse ouvrante et renvoie la position de la parenthèse fermante appariée. Prend en charge l'imbrication et l'échappement par antislash ; en l'absence de parenthèse fermante, renvoie `-1`. La fonction optionnelle `skip(src, i, cc)` renvoie le dernier indice à ignorer ; `stop(cc)` autorise une fin anticipée au niveau le plus externe et, si déclenchée en imbrication, renvoie `-1`.
- `escHtml(text)` échappe les caractères spéciaux dans le texte HTML.
