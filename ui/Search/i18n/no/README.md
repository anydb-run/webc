# Søkekomponent for globalt kommandopanel

En rund frosted glass-søkeknapp med uttrekkbart filterpanel, som støtter snarveiene `/` og `Cmd+K`, automatisk oppdatering av søkedatakilden uten sideoppdatering ved språkskifte, valg med piltastene opp/ned og adaptivt layout for mobilens virtuelle tastatur.

## Brukseksempel

```js
// Metode 1: Send inn en listelaster `(lang) => list`, ved språkskifte oppdateres data automatisk uten sideoppdatering
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Metode 2: Bruk $i18n til aktivt å pushe den nyeste lastefunksjonen (tråder i sanntid mens panelet er åpent)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## Parametere og eksport

- Standardeksport `Search(dom, source, pop_dom, onPick)`: Monter søkeknapp og globale hurtigtaster, returnerer `[setList, unmount]`, `setList(nextSource)` tar også imot en lastefunksjon
- Navnbasert eksport `searchOpen(pop_dom, source, onPick, onClose, onPushSub)`: Vis søkepanelet direkte og returnerer en lukkefunksjon
- `source(lang)`: En lastefunksjon som returnerer en `[name, brief, href?]`-liste eller en Promise, kalles automatisk på nytt ved språkbytte
