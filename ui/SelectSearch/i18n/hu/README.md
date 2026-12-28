# Név, rövidítés és alias alapján keresést támogató egylapos legördülő menü

Írjon be kulcsszót az opciók szűréséhez, majd a nyílbillentyűkkel és az Enterrel erősítse meg a választást, vagy kattintson egérrel, illetve érintse meg érintőképernyőn. Az Esc gomb megszakítja a szerkesztést, és visszaállítja az eredeti opciót. Kilépéskor a beviteli mezőből a pontosan egyező tartalom automatikusan megerősítésre kerül. A felugró panel elhelyezését a [dropPanel](https://webc.site/zh/ui/dropPanel) szolgáltatja, a hosszú listák pedig a [Scroll](https://webc.site/zh/ui/Scroll) virtuális görgetősávját használják; a szűrés után a panel magassága a tartalomhoz alkalmazkodik.

```js
const city = SelectSearch(form)
city.init('Város', [['tokyo', 'Tokió'], ['paris', 'Párizs']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Repülőtér', [
  ['pudong', 'Sanghaj-Pudong', 'PVG', ['Shanghai', 'Pudong']],
  ['haneda', 'Tokió-Haneda', 'HND', ['Tokyo', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` a `dom` elemhez csatolódik. Amikor a felhasználó megerősíti az új opciót, meghívódik az `onChange(value)` függvény. A felugró panel alapértelmezés szerint ugyanolyan széles, mint a beviteli mező; igazítási elemként egy kombinált űrlapsor is átadható.
- `init(label, item_li, value?)` helyben frissíti a címkét és az opciókat. Minden elem `[egyértelmű érték, név, rövidítés?, aliasok listája?]` formátumú; az összes mező karakterlánc, az aliasok listája pedig karakterláncok tömbje. A név részleges egyezést, a rövidítés és az aliasok pedig prefix-egyezést támogatnak. Ha rövidítést ad meg, kiválasztás után az jelenik meg, a név pedig fölötte lebeg.
- Ha a `value` elmarad, a jelenlegi választás megmarad; érvénytelenítés esetén az első elem kerül kiválasztásra. Üres lista letiltja a beviteli mezőt. A lista frissítésekor a már begépelt kulcsszó megmarad.
- `input` egy natív beviteli mező. A `getVal()` a megerősített értéket adja vissza; üres lista esetén üres karakterláncot. Az `isEditing()` jelezzi, hogy van-e még megerősítetlen bevitel.
- `setVal(value, notify = false)` beállítja az opciót; alapértelmezés szerint nem hívja meg a visszahívást. A nem létező értékeket figyelmen kívül hagyja.
- `unmount()` bezárja a felugró panelt, majd eltávolítja a node-okat, a figyelőket és a nyelvi előfizetéseket.
