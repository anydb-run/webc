# Komponent for global søk i kommandopanelet

Rundt søkjeknapp i matt glas med eit oppslagande filterpanel, med støtta for snarvegane `/` og `Cmd+K`, automatisk oppdatering av søkjedatakilden utan sideoppfrisking ved språkskifte, val med piltastane opp/ned samt responsivt oppsett for programvaretastatur på mobil.

## Brukardøme

```js
// Metode éin: send inn (lang) => listelastar, ved språkskifte oppdaterast dataa automatisk utan sideoppfrisking
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Metode 2: Bruk $i18n til aktivt å sende inn den nyaste lastefunksjonen (verkar med ein gong medan panelet er opna)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## Parametrar og eksport

- Standardeksport `Search(dom, source, pop_dom, onPick)`: Monterer søkje-knappen og globale snarvegar og returnerer `[setList, unmount]`. `setList(nextSource)` tek òg imot ein lastefunksjon
- Namneksport `searchOpen(pop_dom, source, onPick, onClose, onPushSub)`: Opnar søkje-panelet direkte og returnerer ein lukkefunksjon
- `source(lang)`: Ein lastefunksjon som returnerer ei liste med `[name, brief, href?]` eller ein Promise, og som blir kalla på nytt automatisk når språk blir bytt
