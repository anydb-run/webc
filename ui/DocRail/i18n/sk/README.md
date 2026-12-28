# Fixovaný bočný panel, ktorého poloha a výška sa prispôsobujú hornému navigačnému panelu

K bočnému panelu pridajte `.DocRail` a umiestnite ho vedľa hlavného obsahu. Počas rolovania stránky zostáva bočný panel pod navigačným panelom a pri nadmernom obsahu ho možno rolovať samostatne.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- `--nav-top` určuje polohu fixácie, pričom predvolene je vyhradených 82 px.
- `--rail-gap` určuje spodnú medzeru, pričom predvolene je vyhradených 20 px. Z maximálnej výšky `100dvh` sa odpočítajú obe tieto vzdialenosti.
- [Menu](https://webc.site/zh/ui/Menu) a [Timeline](https://webc.site/zh/ui/Timeline) už obsahujú štýly bočného panela. Viacstĺpcové rozloženie možno použiť spolu s [DocGrid](https://webc.site/zh/ui/DocGrid).
