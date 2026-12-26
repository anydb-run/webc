# Navigácia s kartami s prispôsobiteľným vzhľadom

[Tab](https://webc.site/zh/ui/Tab) a [TabLine](https://webc.site/zh/ui/TabLine) zdieľajú rovnaký stav výberu a ovládanie klávesnicou. Ak potrebujete len navigáciu medzi kartami, môžete ich použiť priamo.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'Deň'], ['week', 'Týždeň']],
  'day',
  (value, keyboard) => show(value)
)
```

- Každá položka pozostáva postupne z hodnoty, štítku a voliteľnej funkcie `render(button, label)`. Vyvolávací príspevok na vykreslenie môže vrátiť funkciu na vyčistenie.
- Šípky doľava a doprava prepínajú položky v kruhu, `Home` a `End` vyberú prvú, resp. poslednú položku. Tlačidlá štítkov používajú triedu `.TabBtn`, pri výbere sa pridá trieda `.A`.
- Prepnutie pomocou `setVal(value, false)` nespustí štvrtý parameter `onChange(value, keyboard)`. Piaty parameter `onSelect(value, index, previous)` slúži na synchronizáciu externého zobrazenia a spustí sa aj pri inicializácii a tichom prepnutí. Pri prvom vyvolaní je index predchádzajúcej položky -1.
- Pomocou `setLabels(labels)` môžete aktualizovať štítky priamo, pri odinštalovaní zavolajte `unmount()`.

## Parametre a exportované funkcie

- `TabBase(dom, item_li, active_val, onChange, onSelect)` vráti `{ nav, setVal, setLabels, unmount }`. Každá položka v `item_li` má tvar `[value, label = '', render?]`, funkcia `render(button, label)` môže vrátiť funkciu na vyčistenie. Ak `active_val` neexistuje, vyberie sa prvá položka.
- `onChange(value, keyboard)` sa spustí pri prepnutí používateľom, parameter `keyboard` označuje, či k prepnutiu došlo pomocou klávesnice. `onSelect(value, index, previous)` sa spustí po inicializácii, prepnutí používateľom aj tichom prepnutí; pri inicializácii je index predchádzajúcej položky -1.
- `setVal(value, notify = true, keyboard = false)` aktualizuje vybranú hodnotu; ak je `notify` nepravdivé, `onChange` sa nevyvolá. `setLabels(label_li)` aktualizuje text štítkov podľa indexu, položky, ktoré nie sú uvedené, zostanú nezmenené.
