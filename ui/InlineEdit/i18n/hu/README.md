# Egysoros szöveg helyben történő szerkesztése

Felhasználónevek, becenevek és hasonló rövid szövegekhez ajánlott. A ceruza ikonra kattintva vagy az aktuális értékre duplán kattintva a beviteli mező lecseréli a megjelenített sort és ki is jelöli az eredeti szöveget. Enterrel vagy a pipa ikonra kattintva menthető, Esc-vel vagy a keresztre kattintva visszavonható. A fókusz elvesztésekor a tervezet megmarad.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('Felhasználónév', 'Ez a felhasználónév már foglalt')
```

- A `rename(value)` a két végéről levágott szöveget kapja meg. Sikeres mentés esetén `1`-t, elutasítás esetén `0`-t ad vissza, hálózati hiba esetén pedig közvetlenül kivételt dob. Aszinkron visszaadást is támogat.
- Üres tartalom nem küldhető be. Ha a tartalom nem változott, a szerkesztés azonnal bezárul. Sikertelen mentés esetén a beírt szöveg megmarad, a módosítás után újra megpróbálható. Az opcionális `onSaved(value)`-t csak a tényleges módosítás sikeres elfogadása után hívja meg.
- A legutolsó paraméter az alapbeviteli mező `autocomplete` tulajdonsága, amelynek alapértelmezett értéke `off`.
- Az `init(title, invalid?)` frissíti a címkét és az elutasítási üzenetet. Nyelvváltásnál ismét meghívható, miközben a jelenlegi bevitel változatlan marad.
- Egy külső gombbal a `start()` meghívásával indítható el a szerkesztés. Az oldal elhagyásakor az `unmount()`-ot kell hívni.

Több beviteli mező együttes beküldésekor az [EditRow](https://webc.site/zh/ui/EditRow) `editForm` segítségével a űrlap külön oldalon is elhelyezhető.
