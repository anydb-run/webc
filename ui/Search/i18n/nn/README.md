# Komponent for global søk i kommandopanelet

Rund søkeknapp med matt glas-effekt i samband med eit oppslagande filterpanel. Støttar snarvegane `/` og `Cmd+K`, val med piltastane opp og ned, samt responsivt oppsett for programknappane på mobil.

## Brukardøme

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Kopier komponenten med eitt klikk', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Parametrar og eksport

- Standardeksporten `Search(dom, listGet, pop_dom, onPick)`: festar søkeknappen og den globale snarvegen, returnerer `unmount()`
- Namneksporten `searchOpen(pop_dom, listGet, onPick, onClose)`: opnar søkepanelet direkte og returnerer ein lukkefunksjon
- `listGet`: støttar anten ei array eller ein synkron/asynkron funksjon som returnerer ei liste med `[name, brief, href?]`
