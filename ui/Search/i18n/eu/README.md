# Komando-panel globalaren bilaketa-osagaia

Beira mateko bilaketa-botoi biribilak iragazki-panel flotagarri bat dakar; `/` eta `Cmd+K` tekla-lasterbideak onartzen ditu, hizkuntza aldatzean bilaketa-datu-iturria berrkargatu gabe automatikoki eguneratzen du, gokoaren goiko-beheko aukeraketa eta mugikorreko teklatura leunaren diseinu egokitzapena ditu。

## Erabilera-adibidea

```js
// Modu 1: (lang) => zerrenda-kargatzailea pasatzea; hizkuntza aldatzean datuak berrkargatu gabe automatikoki eguneratzen dira
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Modu 2: $i18n-rekin zerrenda berriena aktiboki bidaltzea (panela irekita dagoen bitartean berehala aplikatzen da)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## Parametroak eta esportazioak

- Lehenetsitako esportazioa: `Search(dom, source, pop_dom, onPick)`: bilaketa-botoia eta globalako tekla-lasterbideak muntatzen ditu, eta `[setList, unmount]` itzultzen du
- Izendatutako esportazioa: `searchOpen(pop_dom, source, onPick, onClose)`: bilaketa-panela zuzenean irakurtzen du eta ixteko funtzioa itzultzen du
- `source`: `[name, brief, href?]` zerrenda-arraya edo `(lang) => list | Promise<list>` kargatze-dinamikoko funtzioa onartzen du
