# Globális parancspanel-kereső komponens

Kerek, matt üveg keresőgomb kiugró szűrőpanellel; támogatja a `/` és a `Cmd+K` billentyűparancsokat, nyelv váltáskor frissítés nélkül automatikusan frissíti a keresési adatkészletet, billentyűzettel felfelé-lefelé történő kijelölést, valamint mobilos szoftveres billentyűzethez adaptív elrendezést kínál.

## Beépítési tudnivalók

Elég megnyitni a panelt a bevitelhez. A komponens egyszerre tölti be a keresési listamodult és az adatokat; a betöltés alatt `Load` jelenik meg, sikertelenség esetén pedig újra megpróbálható. Eredmény kiválasztásakor az `onPick(item)` megkapja a teljes elemet, és az alkalmazás dönti el, hogyan navigáljon. Ha csak egyszer szeretnénk megnyitni a panelt, hívjuk meg a `searchOpen` függvényt, és mentsük el az általa visszaadott bezáró függvényt.

## Használati példa

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Ha az adatok a komponens szótárából származnak, közvetlenül a szótár visszahívásában inicializálhatók. Nyelv változásakor újra meghívjuk az `init` függvényt; a már megnyitott panel az új listával frissíti az eredményeket, miközben megőrzi a keresési kifejezést.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

Az oldal bezárásakor előbb hívjuk meg az `un_i18n()` függvényt a külső előfizetés megszüntetéséhez, majd az `unmount()` függvényt a panel bezárásához és a gyorsbillentyű felszabadításához.

## Paraméterek és exportálás

- A `Search(dom, pop_dom, onPick?)` hívásával berakhatjuk a keresési gombot és a gyorsbillentyűt; a függvény `[init, unmount]` értéket ad vissza. Az `init(sourceGet)` segítségével beállíthatjuk vagy lecserélhetjük a betöltési függvényt.
- Nevesített export `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`: közvetlenül megnyitja a keresési panelt, és a bezáró függvényt adja vissza.
- A `sourceGet(lang, signal)` függvény egy nyelvkódot és egy opcionális megszakítási jelet kap meg, elemek tömbjét vagy a tömbre teljesülő Promise-ot ad vissza. Minden elem `[name, brief, href?]` formátumú: sorrendben a név, a rövid leírás és az opcionális hivatkozás. Eredmény hiányában `[]`-t ad vissza. Nyelvváltásakor, adatforrás-cseréjekor vagy a panel bezárásakor a korábbi signal megszakítódik, így a késett eredmények nem írják felül az új listát.
- Az `onPick(item)` a kiválasztott teljes elemet kapja meg, nincs szükség visszatérített értékre. A komponens a meghívás után azonnal bezárja a panelt.
