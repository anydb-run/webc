# Připnutý boční panel, který dle horní navigace přizpůsobuje polohu i výšku

Bočnímu panelu přidejte `.DocRail`, aby se zobrazoval vedle hlavního obsahu. Při rolování stránky se boční panel zastaví pod navigací; pokud je obsah příliš dlouhý, lze jej scrollovat samostatně.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- `--nav-top` určuje polohu připnutí; výchozí rezervace je 82 px.
- `--rail-gap` určuje dolní rezervovaný prostor; výchozí hodnota je 20 px. Maximální výška se získá odečtením těchto dvou vzdáleností od `100dvh`.
- [Menu](https://webc.site/zh/ui/Menu) i [Timeline](https://webc.site/zh/ui/Timeline) již obsahují styly bočního panelu. Vícesloupcové rozložení lze použít spolu s [DocGrid](https://webc.site/zh/ui/DocGrid).
