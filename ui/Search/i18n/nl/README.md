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

// Methode 2: Gebruik $i18n om de nieuwste lijst actief te pushen (wordt direct van kracht zolang het paneel geopend is)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## Parameters en exports

- Standaard export `Search(dom, source, pop_dom, onPick)`: monteert de zoekknop en de globale sneltoetsen, retourneert `[setList, unmount]`
- Genoemde export `searchOpen(pop_dom, source, onPick, onClose)`: opent het zoekpaneel direct en retourneert de sluitfunctie
- `source`: ondersteunt een `[name, brief, href?]`-lijstarray of een `(lang) => list | Promise<list>`-dynamische laadfunctie
