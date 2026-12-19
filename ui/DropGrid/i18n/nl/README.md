# Automatisch gerangschikte pictogrammenmenu

Voer `webc add DropGrid` uit. De ronde driehoekige knop klapt het pictogrampaneel uit, geschikt voor werkbalken en inlogpop-ups. Het paneel kiest het aantal rijen en kolommen op basis van de breedte van de container, de resterende ruimte in het zichtvenster en het langste label. De laatste rij wordt gecentreerd. Bij onvoldoende hoogte kan er gescrold worden.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Meer acties', ['Kopiëren', 'Delen'])
```

- `DropGrid(dom, item_li, cls?)` rangschikt de pictogrammen op basis van de breedte van `dom`. `cls` is de stijl van de activeringsknop, standaard `BtnC`.
- Elk item is een array `[callback, pictogramklassenaam]`. Het pictogram wordt ingesteld via `.CopyIcon > .Ico`. `init(title, label_li)` werkt de schermlezer-naam en de optie-tekst van de knop synchroon bij. Een reeds geopend paneel wordt opnieuw gemeten.
- Gebruik de pijltjestoetsen om tussen rijen of links en rechts te bewegen. Druk op Enter om een actie uit te voeren, en op Esc om in te klappen en de focus terug te geven aan de knop. Het component hergebruikt de positionerings- en sluitlogica van [DropMenu](https://webc.site/zh/ui/DropMenu). Roep `unmount()` aan voordat u het verwijdert.
- Als u buiten het menu direct enkele knoppen wilt weergeven, gebruik dan [DropBar](https://webc.site/zh/ui/DropBar).
