# Upravte riadok na mieste a uložte ho

Vľavo sa zobrazujú názvy polí a ich aktuálne hodnoty; pri prázdnej hodnote sa zobrazí iba názov poľa. Kliknutím na ceruzku rozbalíte formulár, stlačením Enter ho uložíte alebo stlačením Esc zrušíte. Validáciu polí zabezpečuje [Input](https://webc.site/zh/ui/Input). Ak je odoslanie zamietnuté alebo dôjde k chybe požiadavky, nad tlačidlami akcií sa zobrazí upozornenie a návrh sa ponechá, aby ste mohli skúsiť znova.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('Mesto')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Aktuálne mesto', 'Zadajte názov mesta')
```

- `EditRow(dom, value, editor, onSaved?, render?)` prijíma aktuálny reťazec a editor. Predvolene sa obsah zobrazuje ako text; pomocou `render(dom, value)` ho však môžete zobraziť napríklad ako avatár. Funkcia môže vrátiť voliteľnú funkciu na vyčistenie.
- `editor(form, value)` vráti `[prvé vstupné pole, submit, unmount]`. Pri odoslaní sa zavolá `submit()`; v prípade úspechu sa vráti nový zobrazovaný reťazec, pri zamietnutí `null` a pri chybe sa chyba okamžite vyvolá. Podporuje sa asynchrónne odosielanie; v prípade neúspechu zostane zadaný obsah zachovaný.
- `init(title, invalid?, action?)` aktualizuje názov poľa, hlásenie o zamietnutí a ikonové upozornenie, pričom zachováva obsah, ktorý sa práve upravuje. Na spustenie úprav možno zvonka zavolať aj `start(button)`.
- Po úspechu sa zavolá `onSaved(value)`. Volaním `unmount()` sa vyčistia formulár aj zobrazovaný obsah; odoslané a uložené údaje sa aj tak oznámia volajúcemu kódu.

## Samostatné použitie riadka na zobrazenie a formulára

- `editLine(dom, onEdit, pos?)` vráti riadok na zobrazenie. Volaním `init(title, value, action)` aktualizujete text. Do `leading` vľavo možno pripojiť avatár a `current` zobrazuje aktuálnu hodnotu. Ceruzka pomocou [Pop](https://webc.site/zh/ui/Pop) zobrazuje nápovedu k akciám, pričom predvolene je umiestnená vľavo. Kliknutím na ceruzku sa zavolá `onEdit` a po opustení stránky sa zavolá `unmount()`.
- `editForm(dom, editor, value, onSaved, onCancel)` pripojí formulár do určeného kontajnera a vráti `[init, unmount]`. Volaním `init(invalid)` nastavíte hlásenie o zamietnutí. Editor môže prijať tretí parameter – tlačidlo na uloženie, ktoré možno pred pripravením obsahu nastaviť do stavu `disabled`.
- Ak upravujete iba jeden krátky textový riadok, môžete priamo použiť [InlineEdit](https://webc.site/zh/ui/InlineEdit).
