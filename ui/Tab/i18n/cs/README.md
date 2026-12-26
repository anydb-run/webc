# Komponenta pro přepínání záložek (s podporou plynulých konkávních rohů a trvalého stavu)

Komponenta panelu karet napříč platformami, podporující čistě navigační přepínání, vlastní vykreslování karet a plynulé zobrazení karet se zaoblenými rohy a obsahovými panely.

Pokud potřebujete pouze lištu s kartami označenou krátkými podtržítky, použijte [TabLine](https://webc.site/zh/ui/TabLine). Obě varianty sdílejí stav výběru i ovládání klávesnicí. Klávesami se šipkami doleva a doprava lze mezi kartami přepínat a klávesy `Home` a `End` přesouvají na začátek nebo konec.

## Klíčové body integrace

Každá položka musí mít alespoň hodnotu a popisek. Pokud potřebujete vlastní obsah, předávejte také `renderPanel(panel)` a `labelRender(button)`. `setVal(value)` při změně hodnoty výchozím způsobem spouští `onChange(value)`; pokud chcete pouze synchronizovat rozhraní, použijte `setVal(value, false)`. Při odinstalování zavolejte `unmount()`.

## Příklad použití

```js
const [setVal, setLabels, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## Parametry a návratové hodnoty

- `dom` : uzel hostitele pro připojení (mount)
- `item_li`: pole s konfigurací karet `[[val, label, renderPanel?, labelRender?], ...]`, `label` je pevně typu řetězec, `labelRender(btn)` slouží k umístění vlastního obsahu do tlačítka
- `active_val` : výchozí hodnota vybrané položky
- `onChange(val)` : volací funkce při změně vybrané položky
- `store_key` : volitelný klíč perzistence v `localStorage`
- Šestý parametr `lazy` má výchozí hodnotu `false`. Po předání `true` se `renderPanel` provede až při prvním výběru každého panelu; po přepnutí a návratu zůstane již zadaný obsah zachován. Při potřebě asynchroního načítání může panelový callback přímo vrátit funkci pro vyčištění z [lazyMount](../lazyMount/).
- Vrací `[setVal, setLabels, unmount]`: funkci pro aktivní přepínání, funkci `setLabels([label, ...])` pro aktualizaci textu karet podle pozice a funkci pro úklid
