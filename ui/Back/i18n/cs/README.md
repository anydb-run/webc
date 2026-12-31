# Kulaté tlačítko zpět s matným sklem

Kulaté tlačítko zpět s matným sklem, odpovídající specifikacím globálních nástrojových tlačítek, podporující přesměrování na odkaz i vlastní obslužnou rutinu pro kliknutí.

## Klíčové body integrace

Při použití pouze jako odkaz stačí předat `Back(dom, href)`. Při integraci routování předejte navíc `onTap(event)`; komponenta zabrání výchozímu přesměrování odkazu a cíl určí zpětné volání. Pro čistá tlačítka použijte prázdnou adresu. Při odstraňování navigace zavolete vrácenou odinstalovací funkci.

## Příklad použití

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parametry a návratová hodnota

- `dom`：Uzel hostitele, do něhož se komponenta namontuje
- `href`：Adresa odkazu pro přesměrování, výchozí hodnota `'/'`; při předání prázdného řetězce se vykreslí jako kliknutelné tlačítko
- `onTap(e)`：Volitelná obslužná rutina pro kliknutí
- Návratová hodnota：`unmount()` – čistící funkce, která odebere uzel a uvolní odběry událostí i jazykových změn
