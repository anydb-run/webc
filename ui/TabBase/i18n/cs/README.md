# Navigace záložkami s vlastním vzhledem

[Tab](https://webc.site/zh/ui/Tab) a [TabLine](https://webc.site/zh/ui/TabLine) sdílejí stejný systém stavu výběru a ovládání klávesnicí. Pokud potřebujete pouze navigaci záložkami, můžete je použít přímo.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'Den'], ['week', 'Týden']],
  'day',
  (value, keyboard) => show(value)
)
```

- Každá položka obsahuje postupně hodnotu, štítek a volitelnou funkci `render(button, label)`. Volací funkce pro vykreslení může vrátit funkci pro úklid.
- Klávesy doleva a doprava cyklicky přepínají, `Home` a `End` vyberou první a poslední položku. Tlačítka záložek používají třídu `.TabBtn`, po výběru se přidává `.A`.
- `setVal(value, false)` při přepnutí nevolá čtvrtý parametr `onChange(value, keyboard)`. Pátý parametr `onSelect(value, index, previous)` slouží k synchronizaci externího zobrazení a spustí se také při inicializaci a tichém přepnutí. Při prvním volání je index předchozí položky -1.
- Pomocí `setLabels(labels)` aktualizujte štítky na místě; při odinstalaci zavolejte `unmount()`.

## Parametry a exporty

- `TabBase(dom, item_li, active_val, onChange, onSelect)` vrací `{ nav, setVal, setLabels, unmount }`. Každá položka v `item_li` má tvar `[value, label = '', render?]`, přičemž `render(button, label)` může vrátit funkci pro úklid. Pokud `active_val` neexistuje, vybere se první položka.
- `onChange(value, keyboard)` se spustí při uživatelském přepnutí; `keyboard` označuje, zda k přepnutí došlo pomocí klávesnice. `onSelect(value, index, previous)` se spustí po inicializaci, uživatelském přepnutí i tichém přepnutí; při inicializaci je index předchozí položky -1.
- `setVal(value, notify = true, keyboard = false)` aktualizuje vybranou hodnotu; pokud je `notify` nepravdivé, `onChange` se nevolá. `setLabels(label_li)` aktualizuje text štítků podle indexu; položky, které nejsou uvedeny, zůstanou beze změny.
