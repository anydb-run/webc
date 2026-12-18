# Globalt kommandopanel-søgekomponent

Rundt, matglasagtigt søgeknap med et pop op-filterpanel, der understøtter genvejstasterne `/` og `Cmd+K`, automatisk opdatering af søgedatakilden uden sideopdatering ved sprogskift, valg med op/ned-pilene samt responsivt layout til mobilsofttastatur.

## Brugseksempel

```js
// Metode 1: Overfør (lang) => listelaster, som automatisk opdaterer dataene uden sideopdatering ved sprogskift
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Metode 2: Brug $i18n til aktivt at sende den seneste indlæsningsfunktion (træder i kraft øjeblikkeligt, mens panelet er åbent)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## Parametre og eksport

- Standardudførsel af `Search(dom, source, pop_dom, onPick)`: monterer søgeknappen og globale genvejstaster, returnerer `[setList, unmount]`, `setList(nextSource)` accepterer ligeledes en indlæsningsfunktion
- Navngivet udførsel af `searchOpen(pop_dom, source, onPick, onClose, onPushSub)`: åbner søgepanelet direkte og returnerer en lukkefunktion
- `source(lang)`: en indlæsningsfunktion, der returnerer en liste `[name, brief, href?]` eller et Promise, og som automatisk genkaldes, når sproget skiftes
