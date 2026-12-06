# Globalt kommandopanel-søgekomponent

Rundt frosted-glass-søgningssymbol i kombination med et pop op-filterpanel. Understøtter genvejstasterne `/` og `Cmd+K`, valg med op/ned-pile på tastatur samt adaptivt layout til mobilens soft keyboard.

## Brugseksempel

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Kopiér komponent med ét klik', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Parametre og eksport

- Standardeksport `Search(dom, listGet, pop_dom, onPick)`: monterer søgesymbolet og de globale genvejstaster og returnerer `unmount()`
- Navngivet eksport `searchOpen(pop_dom, listGet, onPick, onClose)`: åbner søgepanelet direkte og returnerer en lukkefunktion
- `listGet`: understøtter enten en array eller en synkron/asynkron funktion, der returnerer en liste i formatet `[name, brief, href?]`
