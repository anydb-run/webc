# Takmontert navigasjonsmeny med matt sidepanel

Sömløst tak- og sidepanel i flytende glass (uten ytre skygge) som ved hjelp av `var(--nav-top, 68px)` glatt synkroniserer posisjonering og begrenser den synlige høyden når den øvre navigasjonslinjen foldes sammen eller vises. Panelet har innebygd tittelavskiller, flernivåindentering (`.L3`) og en blå venstreindikator for den aktive tilstanden. Det støtter dynamisk CSR-gjengivelse og gradvis hydrering med SSG.

## Viktige punkter ved integrering

Overfør en `[label, href, active, level]`-liste for å beholde lenkenes naturlige oppførsel. Ved behov for navigasjon innen nettstedet, overfør `onPick(href, index, label)` – det valgte elementet oppdateres først. Eksisterende statiske menyer kan knyttes direkte ved hjelp av `menuHydrate`. Kal den tilsvarende opprydningsfunksjonen ved avlasting.

## Bruksempel

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Dokumenter', [
  ['Kom i gang raskt', '#start', true],
  ['Mappestruktur', '#tree', false, 3]
])

// Progressivt hydrert statisk gjengitt DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametere og eksport

- `Menu(dom, onPick = null, cls = '')` monterer sidemenyen og returnerer `{ root, init, setActive, unmount }`. `cls` legges til i rotens klassenavn.
- `init(title, item_li)` oppdaterer tittelen og lenkelisten synkront. Hvert element er `[label, href, active?, level?]`; når `level` er over 2, brukes indenteringsklasser som `.L3`, og ved utlatelse behandles elementet som nivå 1. Tittelfeltet skjules når tittelen er en tom streng.
- `setActive(indexOrHref)` oppdaterer det aktuelle elementet med en nullbasert indeks eller lenkeadresse og ruller til en synlig posisjon.
- Når `onPick(href, index, label)` er overført, oppdateres det aktuelle elementet før lenkeklikket, den naturlige omdirigeringen hindres og callback-kallet utføres. Etter at callbacken returneres, bestemmer applikasjonen navigasjonen.
- Navngitt eksport `menuHydrate(root, onPick = null)`: tar direkte over forhåndsrendrete `.Menu`-noder og returnerer `[setActive, unmount]`. Returnerer en no-op-funksjon hvis `.MenuList` mangler i noden.
