# Globale zoekcommandopaneelcomponent

Ronde zoekknop met matglas-effect en uitklapbaar filterpaneel, met ondersteuning voor de sneltoetsen `/` en `Cmd+K`, automatisch bijwerken van de zoekgegevensbron zonder verversing bij taalschakeling, selectie via pijltjestoetsen omhoog/omlaag en adaptieve soft-toetsenbordlay-out op mobiele apparaten.

## Integratie: kernpunten

Open het paneel om direct in te typen. De component laadt zowel de zoeklijstmodule als de gegevens tegelijk; tijdens het laden verschijnt `Load`, bij een fout kan het opnieuw worden geprobeerd. Bij het selecteren van een resultaat ontvangt `onPick(item)` het volledige item, en de applicatie beslist hoe er navigatie plaatsvindt. Als het paneel maar eenmaal geopend hoeft te worden, roep je `searchOpen` aan en bewaar je de sluitfunctie die het retourneert.

## Gebruiksvoorbeeld

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Als de gegevens uit de componentenlexicon afkomstig zijn, kun je direct in de lexiconcallback initialiseren. Bij een taalwissel roep je `init` opnieuw aan; het geopende paneel vernieuwt de resultaten met de nieuwe lijst en behoudt de zoekterm.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

Bij het sluiten van de pagina roep je eerst `un_i18n()` aan om externe abonnementen te beëindigen, daarna `unmount()` om het paneel te sluiten en de sneltoetsen vrij te geven.

## Parameters en exports

- Roep `Search(dom, pop_dom, onPick?)` aan om de zoekknop en de sneltoetsen te monteren; het retourneert `[init, unmount]`. Gebruik `init(sourceGet)` om de laadfunctie in te stellen of te verwisselen.
- Genaamde export `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`: opent direct het zoekpaneel en retourneert de sluitfunctie
- `sourceGet(lang, signal)` ontvangt een taalcode en een optioneel annuleringssignaal en retourneert een itemarray of een Promise die op zo'n array resolveert. Elk item is `[name, brief, href?]`: respectievelijk de naam, de beschrijving en een optionele link. Bij geen resultaten wordt `[]` teruggegeven. Bij taalwissel, wissel van gegevensbron of sluiting van het paneel wordt het oude signaal afgebroken; te laat aankomende resultaten overschrijven de nieuwe lijst niet.
- `onPick(item)` ontvangt het geselecteerde volledige item; een retourwaarde is niet vereist. Na het aanroepen door de component wordt het paneel direct gesloten.
