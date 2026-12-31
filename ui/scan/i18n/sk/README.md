# scan skenovanie znakov a eskapovanie

Čisto JS nástroj spoločný pre Markdown a analyzátor matematických vzorcov. Importujte podľa potreby; nezaťažuje analyzátor, štýly ani písma.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Indexy sa počítajú podľa UTF-16 kódových jednotiek reťazca v JavaScripte a možno ich priamo odovzdať do `slice`.

- `scanWhile(src, i, match)` začína od `i` a vracia pozíciu prvého znaku, ktorý nespĺňa `match(kód znaku)`; ak dôjde až na koniec, vráti dĺžku reťazca.
- `skipWs(src, i)` preskočí medzery a tabulátory. `runEnd(src, i, cc)` začína od už zhodného znaku a vracia pozíciu konca súvislej sekvencie rovnakých znakov.
- `pairEnd(src, start, left, right, skip, stop)` začína hneď za ľavou zátvorkou a vracia pozíciu zodpovedajúcej pravej zátvorky. Podporuje vnorenie aj eskapovanie spätným lomkom; ak pravá zátvorka chýba, vráti `-1`. Voliteľný `skip(src, i, cc)` vracia posledný index na preskočenie; `stop(cc)` na najvyššej úrovni umožňuje predčasné ukončenie, no pri použití vo vnorení vráti `-1`.
- `escHtml(text)` eskapuje špeciálne znaky v HTML texte.
