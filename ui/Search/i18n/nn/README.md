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

// Metode to: bruk $i18n til aktivt å skikke den nyaste lista (verkar med ein gong medan panelet er opna)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## Parametrar og eksport

- Standardeksport `Search(dom, source, pop_dom, onPick)`: monterer søkjeknappen og globale snarvegane, returnerer `[setList, unmount]`
- Namngjeven eksport `searchOpen(pop_dom, source, onPick, onClose)`: opnar søkje panelet direkte og returnerer ein lukkefunksjon
- `source`: støttar eit liste-array på forma `[name, brief, href?]` eller ein dynamisk lastingsfunksjon `(lang) => list | Promise<list>`
