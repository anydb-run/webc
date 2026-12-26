# Rozbaľovacie pole s výberom jednej položky, ktoré umožňuje vyhľadávanie podľa názvu, skratky a aliasu

Zadajte kľúčové slovo na filtrovanie možností, potvrďte šípками a klávesou Enter alebo vyberte položku myšou či dotykom. Kláves Esc zruší úpravu a obnoví pôvodnú možnosť. Po opustení vstupného poľa sa úplne zhodujúci obsah automaticky potvrdí. Vyskakovacie okno sa lokalizuje pomocou [dropPanel](https://webc.site/zh/ui/dropPanel), dlhý zoznam využíva virtuálny posuvník z [Scroll](https://webc.site/zh/ui/Scroll) a jeho výška sa po filtrovaní prispôsobuje obsahu.

```js
const city = SelectSearch(form)
city.init('Mesto', [['tokyo', 'Tokio'], ['paris', 'Paríž']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Letisko', [
  ['pudong', 'Šanghaj Pudong', 'PVG', ['Shanghai', 'Pudong']],
  ['haneda', 'Tokio Haneda', 'HND', ['Tokyo', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` sa pripája do `dom`. Keď používateľ potvrdí novú možnosť, zavolá sa `onChange(value)`. Vyskakovacie okno má štandardne rovnakú šírku ako vstupné pole; ako zarovnávacia položka možno odovzdať aj riadok kombinovaného formulára.
- `init(label, item_li, value?)` aktualizuje na mieste štítok a možnosti. Každá položka má tvar `[jedinečná_hodnota, názov, skratka?, zoznam_aliasov?]`. Všetky polia sú reťazce a zoznam aliasov je pole reťazcov. Názov podporuje čiastočnú zhodu, skratka a aliasy podporujú zhodu podľa prefixu. Ak je nastavená skratka, po vybratí sa zobrazí skratka a názov sa zobrazí nad ňou.
- Ak sa `value` vynechá, zachová sa aktuálna voľba; ak je pole neplatné, vyberie sa prvá položka. Prázdny zoznam deaktivuje vstupné pole. Pri aktualizácii zoznamu sa zachováva kľúčové slovo, ktoré používateľ práve zadáva.
- `input` je natívne vstupné pole. `getVal()` vracia potvrdenú hodnotu; pri prázdnom zozname vracia prázdny reťazec. `isEditing()` určuje, či je aktuálne nejaký nepotvrdený vstup.
- `setVal(value, notify = false)` nastaví možnosť; štandardne nespustí spätné volanie. Neexistujúce hodnoty sa ignorujú.
- `unmount()` zatvorí vyskakovacie okno a vyčistí uzly, odpočúvania aj predplatné jazykových údajov.
