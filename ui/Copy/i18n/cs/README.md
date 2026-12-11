# Komponenta tlačítka s ikonou pro kopírování jedním kliknutím (s bublinovým upozorněním a automatickým resetem)

Kompaktní ovládací prvek pro kopírování ikon; po najetí myší nebo kliknutí zobrazí stav v plovoucí bublině a po dvou sekundách se automaticky resetuje.

## Příklad použití

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Popis parametrů

- `dom`：Cílový uzel pro připojení
- `textGet`: řetězec ke zkopírování nebo funkce pro načtení textu `() => string`
- Návratová hodnota: čisticí funkce `unmount()`, která zruší události, časovače a předplatné jazyka
