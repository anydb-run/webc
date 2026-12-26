# Kétirányú kötés a helyi tároló és az oldal állapota között

A böngészőben kulcsnevekhez köthetjük a karakterláncokat. A [store](https://webc.site/zh/ui/store) szolgáltatás újrahasznosítása a localStorage olvasásához és írásához, az [rx](https://webc.site/zh/ui/rx) az ugyanazon oldalon lévő példányok szinkronizálásához, a [dom](https://webc.site/zh/ui/dom) pedig a lapok közötti storage-hallgatók megosztásához.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- A `storeBind(key, apply)` függvénynek nem üres kulcsnevet és frissítő függvényt kell átadni. Az első kötésekor azonnal meghívódik az `apply(value)`. Ha nincs rekord, vagy a tároló nem érhető el, üres karakterlánc kerül átadásra.
- A `save(value)` függvény elmenti a karakterláncot, és értesíti a többi azonos nevű kötést, de nem írja felül a kiindító kötést. Ismétlődő értékek esetén nem küld értesítést. Lapon kívüli módosítás vagy rekordtörlés esetén az adott kulcsot újraolvasja.
- A különböző mezők különböző kulcsneveket használnak. A tároló elérhetetlensége esetén is szinkronizálhatók az aktuális oldalon már csatolt példányok.
- A `unbind()` függvény megszünteti a kötést, és érvényteleníti az adott hívás során visszaadott írási függvényt. Többször is meghívható.
