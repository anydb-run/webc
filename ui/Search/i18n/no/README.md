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

// Metode 2: Sammen med $i18n, send aktivt den nyeste listen (trår i kraft umiddelbart mens panelet er åpent)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## Parametere og eksport

- Standard-eksport `Search(dom, source, pop_dom, onPick)`: Monterer søkeknappen og de globale snarveiene, returnerer `[setList, unmount]`
- Navngitt eksport `searchOpen(pop_dom, source, onPick, onClose)`: Åpner søkepanelet direkte og returnerer lukkefunksjonen
- `source`: Støtter en listearray `[name, brief, href?]` eller en dynamisk lastingsfunksjon `(lang) => list | Promise<list>`
