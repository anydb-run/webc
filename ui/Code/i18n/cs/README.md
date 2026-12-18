# Kontejner pro zobrazení kódu ve světlém provedení a kopírování jedním kliknutím

Kódové bloky a rámečky pro jednorádkové příkazy se světlým jemným přechodem a skleněným vzhledem, integrované tlačítko pro kopírování s ikonou `Copy`.

## Příklad použití

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parametry a návratové hodnoty

- `dom`: uzel hostitele, ke kterému se komponenta přichytí
- `text`: Počáteční řetězec kódu, který je následně aktualizován přímo pomocí `setText(text)`
- `lang`: volitelný identifikátor jazyka
- `inline`: zda aktivovat kompaktní režim pro jednorádkové příkazy, výchozí hodnota `false`
- Navrátí `[setText, unmount]`: funkce pro aktualizaci obsahu a funkce pro odinstalaci a vyčištění
