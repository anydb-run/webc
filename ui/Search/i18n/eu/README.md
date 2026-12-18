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

// Bigarren modua: $i18n-arekin batera, kargatze-funtzio berriena aktiboki bidali (panela irekita dagoen bitartean berehala aplikatzen da)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## Parametroak eta esportazioak

- Esportazio lehenetsia: `Search(dom, source, pop_dom, onPick)` — bilaketa-botoia eta tekla-laster globalak muntatzen ditu, `[setList, unmount]` itzultzen du, eta `setList(nextSource)`-rek ere kargatze-funtzio bat har dezake
- Esportazio izendatua: `searchOpen(pop_dom, source, onPick, onClose, onPushSub)` — bilaketa-panela zuzenean bistaratzen du eta ixte-funtzioa itzultzen du
- `source(lang)` — `[name, brief, href?]` zerrenda edo Promise bat itzultzen duen kargatze-funtzioa; hizkuntza aldatzean automatikoki berriz deitzen da
