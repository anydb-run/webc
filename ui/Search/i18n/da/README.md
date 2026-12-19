# Globalt kommandopanel-søgekomponent

Rundt, matglasagtigt søgeknap med et pop op-filterpanel, der understøtter genvejstasterne `/` og `Cmd+K`, automatisk opdatering af søgedatakilden uden sideopdatering ved sprogskift, valg med op/ned-pilene samt responsivt layout til mobilsofttastatur.

## Nøglepunkter for integration

Åbn panelet for at skrive. Komponenten indlæser søgeliste-modulet og dataene samtidigt. Under indlæsning vises `Load`, og ved fejl kan der prøves igen. Når et resultat vælges, modtager `onPick(item)` den fulde post, og det er applikationen, der afgør navigationen. Hvis panelet kun skal åbnes én gang, kaldes `searchOpen`, og den returnerede lukkefunktion gemmes.

## Brugseksempel

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Hvis dataene stammer fra komponentens ordbog, kan initialisering ske direkte i ordbogens callback. Når sproget ændres, kaldes `init` igen. Et allerede åbent panel opdaterer resultaterne med den nye liste, mens søgeteksten bevares.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

Ved lukning af siden kaldes først `un_i18n()` for at ophæve det eksterne abonnement, derefter `unmount()` for at lukke panelet og frigøre genvejstasterne.

## Parametre og eksport

- Kalder `Search(dom, pop_dom, onPick?)` for at montere søgeknappen og genvejstasterne, returnerer `[init, unmount]`. Brug `init(sourceGet)` til at indstille eller udskifte indlæsningsfunktionen.
- Navngivet eksport `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`: åbner søgepanelet direkte og returnerer lukkefunktionen
- `sourceGet(lang, signal)` modtager en sprogkode og et valgfrit afbrydelsessignal og returnerer en array af poster eller et Promise, der løses til denne array. Hver post er `[name, brief, href?]` – henholdsvis navn, kort beskrivelse og valgfrit link. Ved ingen resultater returneres `[]`. Ved skift af sprog, udskiftning af datakilde eller lukning af panelet afbrydes det gamle signal, og forsinkede resultater overskriver ikke den nye liste.
- `onPick(item)` modtager den fuldstændige valgte post og behøver ikke at returnere noget. Komponenten lukker panelet umiddelbart efter kaldet.
