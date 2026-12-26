# Aanpasbare iconenknoppenbalk

Voer `webc add DropBar` uit. De knoppenbalk toont een rij ronde iconen in de opgegeven volgorde. Bij onvoldoende ruimte wordt op de laatste positie een driehoekige knop weergegeven; klik erop om [DropGrid](https://webc.site/zh/ui/DropGrid) uit te klappen. Zodra de container breder wordt, verschijnen meer knoppen weer in de rij.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Meer inlogmogelijkheden', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` accepteert een container, een lijst van `[callback, iconclass]` en een optionele stijlklassenaam voor de knoppenbalk. De iconenstijl, zoals `.Google > .Ico`, wordt zowel op de knoppen in de rij als op die in het paneel toegepast.
- `init(title, label_li, aria_li?)` stelt de screenreaderlabel van de uitklapknop, de paneeltekst en optioneel de screenreaderlabel van de knoppen in de rij in. Wanneer de derde parameter wordt weggelaten, wordt de paneeltekst hergebruikt.
- `unmount()` stopt de afmetingsluisteraar, sluit het pop-uppaneel en verwijdert de knoppen.
