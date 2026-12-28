# Automaticky usporiadaná ponuka ikon

Spustite `webc add DropGrid`. Kruhové tlačidlo s trojuholníkom rozbalí panel s ikonami, ktorý sa hodí do panela s nástrojmi aj prihlasovacieho okna. Panel podľa šírky kontajnera, voľného priestoru okna a najdlhšieho popisu určí počet riadkov a stĺpcov; posledný riadok je zarovnaný na stred. Ak je výška nedostatočná, panel sa dá rolovať.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Ďalšie akcie', ['Kopírovať', 'Zdieľať'])
```

- `DropGrid(dom, item_li, cls?)` rozmiestňuje ikony podľa šírky `dom`. `cls` je štýl spúšťacieho tlačidla, predvolene `BtnC`.
- Každá položka má tvar `[callback, trieda ikony]` a ikona sa nastavuje cez `.CopyIcon > .Ico`. `init(title, label_li)` synchronizuje názov tlačidla pre čítačky obrazovky aj text možností; už rozbalený panel sa premeria.
- Šípky prejdú do iného riadku alebo sa posúvajú doľava a doprava, Enter akciu vykoná, Esc panel zbalí a zameranie vráti tlačidlu. Komponent opätovne využíva logiku umiestnenia a zatvárania z [DropMenu](https://webc.site/zh/ui/DropMenu). Pred odstránením zavolajte `unmount()`.
- Ak chcete mimo komponentu priamo zobraziť iba časť tlačidiel, použite [DropBar](https://webc.site/zh/ui/DropBar).
