# Pijl-keuzemenu voor enkele selectie

Voer `webc add DropChoice` uit. Geschikt om naast een vaste titel tussen modi te wisselen. Het huidige item wordt weergegeven met blauwe tekst en een SVG-pijl aan de linkerkant. Bij het opnieuw openen ligt de focus op het huidige item.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Inloggen met telefoon', ['Inloggen met wachtwoord', 'Inloggen met sms'], 0)
```

- `DropChoice(dom, pick_li, cls?)` neemt de optie-callbacks in volgorde aan. De standaardstijl van de triggerknop is `BtnIco`.
- `init(title, label_li, index?)` stelt de schermlezer-naam, de optietekst en de geselecteerde index (vanaf nul) in. Standaard wordt het eerste item geselecteerd. Bij een taalschakeling kan de index worden weggelaten om de selectie te behouden.
- Na selectie wordt het menu ingeklapt en wordt de bijbehorende callback aangeroepen. De pijltjestoetsen omhoog/omlaag verplaatsen de focus, Esc annuleert. `unmount()` verwijdert de knop, het paneel en de listeners.
- Gebruik voor eenmalige bewerkingen [DropMenu](https://webc.site/zh/ui/DropMenu) en voor icoonrasters [DropGrid](https://webc.site/zh/ui/DropGrid).
