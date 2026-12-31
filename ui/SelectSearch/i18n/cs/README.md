# Rozbalovací seznam s možností výběru jedné položky, který podporuje vyhledávání podle názvu, zkratky a aliasu

Zadejte klíčové slovo pro filtrování možností. K potvrzení použijte směrové klávesy a Enter nebo klikněte myší či dotykově. Stisk Esc zruší editaci a obnoví původní možnost. Po opuštění vstupního pole se přesně odpovídající obsah potvrdí automaticky. Vyskakovací panel je lokalizován pomocí [dropPanel](https://webc.site/zh/ui/dropPanel), dlouhý seznam využívá virtuální posuvník z [Scroll](https://webc.site/zh/ui/Scroll) a jeho výška se po filtrování upravuje podle obsahu.

```js
const city = SelectSearch(form)
city.init('Město', [['tokyo', 'Tokio'], ['paris', 'Paříž']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Letiště', [
  ['pudong', 'Šanghaj Pudong', 'PVG', ['Shanghai', 'Pudong']],
  ['haneda', 'Tokio Haneda', 'HND', ['Tokyo', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` se připojí do `dom`. Když uživatel potvrdí novou možnost, zavolá se `onChange(value)`. Vyskakovací panel má standardně stejnou šířku jako vstupní pole; jako prvek pro zarovnání lze také předat řádek kombinovaného formuláře.
- `init(label, item_li, value?)` aktualizuje na místě štítek a možnosti. Každá položka má tvar `[jedinečná_hodnota, název, zkratka?, seznam_aliasů?]`. Všechna pole jsou řetězce a seznam aliasů je pole řetězců. Název lze hledat částečně, zkratka a aliasy podle předpony. Je-li nastavena zkratka, po výběru se zobrazí zkratka a název se zobrazí nad ní.
- Je-li `value` vynechán, zachová se aktuální výběr; při neplatné hodnotě se vybere první položka. Prázdný seznam vstupní pole deaktivuje. Při aktualizaci seznamu se zachová právě zadané klíčové slovo.
- `input` je nativní vstupní pole. `getVal()` vrací potvrzenou hodnotu; u prázdného seznamu vrací prázdný řetězec. `isEditing()` udává, zda je aktuálně zadán dosud nepotvrzený obsah.
- `setVal(value, notify = false)` nastaví možnost; standardně nevyvolá zpětné volání. Neexistující hodnoty se ignorují.
- `unmount()` zavře vyskakovací panel a vyčistí uzly, posluchače i předplatné jazyka.
