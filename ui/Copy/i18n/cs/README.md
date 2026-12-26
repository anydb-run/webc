# Komponenta tlačítka s ikonou pro kopírování jedním kliknutím (s bublinovým upozorněním a automatickým resetem)

Při najetí kurzorem se zobrazí „Kopírovat“. Po zapsání do schránky se zobrazí „Zkopírováno“, pokud prohlížeč zápis odmítne, zobrazí se „Kopírování selhalo“. Upozornění se automaticky obnoví po dvou sekundách.

## Klíčové body integrace

Do funkce `Copy(dom, textGet)` předávejte funkci, která text získá. Například pro zkopírování obsahu vstupního pole použijte `Copy(dom, () => input.value)`, aktuální hodnota se pak čte až při kliknutí. Při změně textu není nutné znovu připojovat komponentu. Po opuštění stránky zavolete vrácenou funkci pro odpojení.

## Příklad použití

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Popis parametrů

- `dom`：Cílový uzel pro připojení
- `textGet()`：funkce, která při každém kliknutí načte text určený ke kopírování, musí vrátit řetězec
- Návratová hodnota: čisticí funkce `unmount()`, která zruší události, časovače a předplatné jazyka
