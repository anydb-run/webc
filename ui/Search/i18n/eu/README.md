# Komando-panel globalaren bilaketa-osagaia

Bilaketa-botoi biribildu eta beira lausotu batek iragazki-panel flotagarriarekin egiten du pare; `/` eta `Cmd+K` tekla-lasterbideak, teklagailu bidez gora-beherako aukeraketa eta mugikorreko teklatu bigarren mailako diseinu egokitzapena onartzen ditu.

## Erabilera-adibidea

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Kopia osagai batuklikarekin', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Parametroak eta esportazioak

- Esportazio lehenetsia: `Search(dom, listGet, pop_dom, onPick)`: bilaketa-botoia eta tekla-lasterbide globalak muntatzen ditu, eta `unmount()` itzultzen du
- Esportazio izendatua: `searchOpen(pop_dom, listGet, onPick, onClose)`: bilaketa-panela zuzenean bistaratzen du eta ixte-funtzioa itzultzen du
- `listGet`: array bat edo `[name, brief, href?]` zerrenda itzultzen duen funtzio sinkrono edo asinkrono bat onartzen du
