# Fastsat mat sidepanelmenu

Nahtloses, flüssigglasagtiges Decken- und Seiten-Navigationspanel (ohne äußeren Schatten), das durch `var(--nav-top, 68px)` sanft mit der oberen Navigationsleiste ein- und ausgeblendet wird, die Positionierung steuert und die Höhe des sichtbaren Bereichs begrenzt. Es verfügt über eine integrierte Titel-Trennlinie, mehrstufige Einrückungen (`.L3`) sowie einen blauen linken Indikationsbalken für den aktuellen Zustand und unterstützt dynamisches CSR-Rendering sowie progressive Hydratisierung bei SSG.

## Vigtige tilslutningspunkter

Overfør listen `[label, href, active, level]` for at bevare linkets oprindelige adfærd. Ved behov for intern navigation overføres `onPick(href, index, label)`, hvorefter det valgte element opdateres først. Eksisterende statiske menuer kan bindes direkte med `menuHydrate`. Ved afinstallation kaldes den tilhørende oprydningsfunktion.

## Brugseksempel

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Dokument', [
  ['Kom i gang', '#start', true],
  ['Mappestruktur', '#tree', false, 3]
])

// Progressiv hydrering af statisk gengivet DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametre og eksport

- `Menu(dom, onPick = null, cls = '')` monterer sidepanelet og returnerer `{ root, init, setActive, unmount }`. `cls` føjes til rodnodens klassenavn.
- `init(title, item_li)` opdaterer synkront titlen og linklisten. Hvert element er `[label, href, active?, level?]`. Hvis `level` er større end 2, anvendes indrykkingsklasser som `.L3`; hvis udeladt, behandles elementet som et førstegradselement. Hvis titlen er en tom streng, skjules titellinjen.
- `setActive(indexOrHref)` opdaterer det aktuelle element baseret på et indeks, der starter ved nul, eller en linkadresse, og ruller til en synlig position.
- Efter overførsel af `onPick(href, index, label)` opdateres det aktuelle element, før linket klikkes, den oprindelige viderestilling blokeres, og callback-funktionen kaldes. Når callback-funktionen returneres, beslutter applikationen navigationen.
- Navngivet eksport `menuHydrate(root, onPick = null)`: overtager direkte den forudrenderede `.Menu`-node og returnerer `[setActive, unmount]`. Hvis noden mangler `.MenuList`, returneres en tom operationsfunktion.
