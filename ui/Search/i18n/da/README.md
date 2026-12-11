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

// Metode 2: Sammen med $i18n sendes den nyeste liste aktivt (træder i kraft med det samme, mens panelet er åbent)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## Parametre og eksport

- Standardudførsel af `Search(dom, source, pop_dom, onPick)`: Monter søgeknappen og den globale genvejstast, og returnér `[setList, unmount]`
- Navngivet udførsel af `searchOpen(pop_dom, source, onPick, onClose)`: Åbn søgepanelet direkte, og returnér lukkefunktionen
- `source`: Understøtter enten en listearray med `[name, brief, href?]` eller en dynamisk indlæsningsfunktion `(lang) => list | Promise<list>`
