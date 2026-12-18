# Kulaté tlačítko zpět s matným sklem

Kulaté tlačítko zpět s matným sklem, odpovídající specifikacím globálních nástrojových tlačítek, podporující přesměrování na odkaz i vlastní obslužnou rutinu pro kliknutí.

## Příklad použití

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parametry a návratová hodnota

- `dom`：Uzel hostitele, do něhož se komponenta namontuje
- `href`：Adresa odkazu pro přesměrování, výchozí hodnota `'/'`; při předání prázdného řetězce se vykreslí jako kliknutelné tlačítko
- `onTap(e)`：Volitelná obslužná rutina pro kliknutí
- Návratová hodnota：`unmount()` – čistící funkce, která odebere uzel a uvolní odběry událostí i jazykových změn
