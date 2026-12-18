# Globale zoekcommandopaneelcomponent

Ronde zoekknop met matglas-effect en uitklapbaar filterpaneel, met ondersteuning voor de sneltoetsen `/` en `Cmd+K`, automatisch bijwerken van de zoekgegevensbron zonder verversing bij taalschakeling, selectie via pijltjestoetsen omhoog/omlaag en adaptieve soft-toetsenbordlay-out op mobiele apparaten.

## Gebruiksvoorbeeld

```js
// Methode 1: Geef een (lang) => lijstlader door; bij taalschakeling worden de gegevens automatisch zonder verversing bijgewerkt
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Methode 2: Gebruik $i18n om actief de nieuwste laadfunctie te pushen (wordt direct van kracht zolang het paneel geopend is)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## Parameters en exports

- Standaard export `Search(dom, source, pop_dom, onPick)`: koppelt de zoekknop en globale sneltoetsen, retourneert `[setList, unmount]`, `setList(nextSource)` accepteert eveneens een laadfunctie
- Genaamde export `searchOpen(pop_dom, source, onPick, onClose, onPushSub)`: opent direct het zoekpaneel en retourneert een sluitfunctie
- `source(lang)`: een laadfunctie die een `[name, brief, href?]`-lijst of een Promise retourneert, wordt automatisch opnieuw aangeroepen bij een taalfietseling
