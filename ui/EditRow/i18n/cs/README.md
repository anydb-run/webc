# Upravit na původním řádku a uložit

Vlevo se zobrazují názvy polí a jejich aktuální hodnoty; u prázdných hodnot se zobrazuje pouze název pole. Kliknutím na tužku rozbalíte formulář, stisknutím Enter uložíte nebo stisknutím Esc zrušíte. Validaci polí zajišťuje [Input](https://webc.site/zh/ui/Input). Pokud je odeslání odmítnuto nebo dojde k výjimce v požadavku, zobrazí se upozornění nad tlačítky akcí a návrh se uloží pro další pokus.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('Město')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Současné město', 'Zadejte název města')
```

- `EditRow(dom, value, editor, onSaved?, render?)` přijímá aktuální řetězec a editor. Ve výchozím nastavení se zobrazuje jako text; pomocí `render(dom, value)` lze zobrazit například avatar a další obsah a vrátit volitelnou funkci pro vyčištění.
- `editor(form, value)` vrací `[první vstupní pole, submit, unmount]`. Při odeslání se zavolá `submit()`; v případě úspěchu vrátí nový řetězec pro zobrazení, při odmítnutí `null`, výjimku přímo vyvolá. Podporuje asynchronní odesílání a po neúspěchu ponechává zadaný obsah.
- `init(title, invalid?, action?)` aktualizuje název pole, upozornění na chybu a ikonu upozornění, přičemž ponechává právě upravovaný obsah. Pro spuštění úprav lze z externího tlačítka rovněž zavolat `start(button)`.
- Po úspěchu se zavolá `onSaved(value)`. Voláním `unmount()` se vyčistí formulář i zobrazovaný obsah; o již odeslaném uložení bude volající stále informován.

## Samostatné použití řádku pro zobrazení a formuláře

- `editLine(dom, onEdit, pos?)` vrací řádek pro zobrazení. Voláním `init(title, value, action)` lze aktualizovat text. Do `leading` vlevo lze připojit avatar a `current` zobrazuje aktuální hodnotu. Tužka pomocí [Pop](https://webc.site/zh/ui/Pop) zobrazuje nápovědu k akcím, přičemž výchozí pozice je vlevo. Kliknutím na tužku se zavolá `onEdit` a po opuštění stránky `unmount()`.
- `editForm(dom, editor, value, onSaved, onCancel)` připojí formulář do zadaného kontejneru a vrací `[init, unmount]`. Voláním `init(invalid)` lze nastavit upozornění na chybu. Editor může přijmout třetí parametr pro tlačítko uložení, které lze před připravením obsahu nastavit jako `disabled`.
- Pokud upravujete pouze krátký text v jednom řádku, můžete přímo použít [InlineEdit](https://webc.site/zh/ui/InlineEdit).
