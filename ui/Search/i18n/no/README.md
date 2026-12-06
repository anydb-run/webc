# Søkekomponent for globalt kommandopanel

Rund søkeknapp i frosted glass-stil med uttrekkbart filterpanel; støtter snarveiene `/` og `Cmd+K`, opp- og nedvalgtaster samt responsiv tilpasning til mobilens virtuelle tastatur.

## Brukseksempel

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Kopier komponent med ett klikk', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Parametere og eksport

- Standardeksport `Search(dom, listGet, pop_dom, onPick)`: Monterer søkeknapp og globale snarveier, returnerer `unmount()`
- Navngitt eksport `searchOpen(pop_dom, listGet, onPick, onClose)`: Viser søkepanelet direkte og returnerer en lukkefunksjon
- `listGet`: Støtter en array eller en synkron/asynkron funksjon som returnerer en liste med `[name, brief, href?]`
