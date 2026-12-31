# Kontejner pro zobrazení kódu ve světlém provedení a kopírování jedním kliknutím

Kódové bloky a rámečky pro jednorádkové příkazy se světlým jemným přechodem a skleněným vzhledem, integrované tlačítko pro kopírování s ikonou `Copy`.

## Klíčové body integrace

Pokud zobrazujete pouze jeden textový úryvek, použijte `Code(dom, text)`. Označení jazyka a vnitřní režim lze vynechat. Při změně příkazu jednoduše zavolejte `setText(next)`; tlačítko pro kopírování přečte aktualizovaný obsah. Při odstranění bloku kódu zavolejte `unmount()`, čímž se současně odstraní i interakce pro kopírování.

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
- Pokud už uzel kódu existuje, použijte jmenovaný export `codeCopy(root, code)` pro přidání tlačítka pro kopírování do kontejneru. Zavoláním vrácené funkce pro čištění lze tlačítko odstranit a původní kód zachovat.
