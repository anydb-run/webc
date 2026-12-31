# Připnutý boční panel, který dle horní navigace přizpůsobuje polohu i výšku

Bočnímu panelu přidejte `.DocRail`, aby se zobrazoval vedle hlavního obsahu. Při rolování stránky se boční panel zastaví pod navigací; pokud je obsah příliš dlouhý, lze jej scrollovat samostatně.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- Dokumentární navigace, obsah článku a časová osa blogu používají rolovací seznam [Scroll](https://webc.site/zh/ui/Scroll), přičemž nadpis a filtr zůstávají nahoře. Když seznam přesáhne dostupnou výšku, zobrazí se posuvník po rolování nebo přesunutí kurzoru do oblasti posuvníku. Při přepínání článků se aktuální položka posune do viditelné oblasti.
- `--nav-top` určuje polohu připnutí; výchozí rezervace je 82 px.
- `--rail-gap` určuje dolní rezervovaný prostor; výchozí hodnota je 20 px. Maximální výška se získá odečtením těchto dvou vzdáleností od `100dvh`.
- [Menu](https://webc.site/zh/ui/Menu) i [Timeline](https://webc.site/zh/ui/Timeline) již obsahují styly bočního panelu. Vícesloupcové rozložení lze použít spolu s [DocGrid](https://webc.site/zh/ui/DocGrid).
