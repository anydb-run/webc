# Szerkessze az eredeti sorban, majd mentse el

A bal oldalon a mező neve és az aktuális értéke jelenik meg; üres érték esetén csak a mező neve látható. A ceruza ikonra kattintva kibontható az űrlap; az Enter lenyomásával menthet, az Esc lenyomásával pedig visszavonhatja. A mezők validálását az [Input](https://webc.site/zh/ui/Input) kezeli. Ha a beküldést elutasítják, vagy hiba lép fel a kérés során, a műveleti gombok felett jelenik meg egy értesítés, a vázlat pedig megmarad az újrapróbáláshoz.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('Város')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Jelenlegi város', 'Adja meg a város nevét')
```

- `EditRow(dom, value, editor, onSaved?, render?)` fogadja az aktuális karakterláncot és a szerkesztőt. Alapértelmezés szerint szövegként jeleníti meg, de a `render(dom, value)` segítségével avatar vagy más tartalom is megjeleníthető; opcionálisan visszaadható egy tisztítófüggvény is.
- `editor(form, value)` egy `[első bemeneti mező, submit, unmount]` tömböt ad vissza. Beküldéskor meghívódik a `submit()`; sikeres beküldés esetén az új megjelenítési karakterláncot adja vissza, elutasítás esetén `null`-t, hiba esetén pedig közvetlenül kivételt dob. Támogatja az aszinkron beküldést; sikertelenség esetén a beírt adatok megmaradnak.
- `init(title, invalid?, action?)` frissíti a mező nevét, az elutasítási üzenetet és az ikonjelzést, miközben megőrzi a szerkesztés alatt álló tartalmat. Külső gombból is elindítható a szerkesztés a `start(button)` hívásával.
- Siker esetén meghívódik az `onSaved(value)`. Az `unmount()` hívásával tisztítható az űrlap és a megjelenített tartalom; a már beküldött mentésről továbbra is értesül a hívó fél.

## A megjelenítési sor és az űrlap különálló használata

- `editLine(dom, onEdit, pos?)` visszaadja a megjelenítési sort. Az `init(title, value, action)` hívásával frissíthető a szöveg. A bal oldali `leading` területre avatar rögzíthető, a `current` pedig az aktuális értéket jeleníti meg. A ceruza ikonhoz [Pop](https://webc.site/zh/ui/Pop) segítségével jeleníthetők meg műveleti tippek; ezek alapértelmezésben balra helyezkednek el. A ceruza ikonra kattintva meghívódik az `onEdit`, az oldal elhagyásakor pedig az `unmount()`.
- `editForm(dom, editor, value, onSaved, onCancel)` az adott konténerbe beépíti az űrlapot, és `[init, unmount]` párost ad vissza. Az `init(invalid)` hívásával állítható be az elutasítási üzenet. A szerkesztő harmadik paraméterként megkapja a mentési gombot; amíg a tartalom nem áll készen, a gomb `disabled` állapotba helyezhető.
- Ha csak egyetlen rövid szövegsort kell módosítani, közvetlenül használható az [InlineEdit](https://webc.site/zh/ui/InlineEdit).
