# Při posouvání dolů skryje, při posouvání nahoru zobrazí

Monitoruje směr posouvání kontejneru a s prahovou hodnotou pro potlačení chvění spouští sbalení či zobrazení navigační lišty nebo plovoucí nástrojové lišty.

## Klíčové body integrace

Povinnými parametry jsou posouvatelný kontejner a `onChange(hidden, floated)`. `offset` určuje pozici, od které se prvek začne vznášet, a `delta` určuje, o kolik se musí posunout, aby se změnila viditelnost. Zpětné volání se spustí pouze při změně stavu; po opuštění stránky zavolejte vrácenou funkci pro odpojení.

## Příklad použití

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Parametry a návratové hodnoty

- `scroll_view`: prvek kontejneru pro monitorování posouvání
- `onChange(hide)`: zpětné volání při změně stavu; při posouvání dolů a skrytí se předává `true`, při posouvání nahoru a zobrazení `false`
- `offset = 48`: horní bezpečnostní prahová hodnota; pokud posun nepřesáhne tuto hodnotu, prvek zůstává vždy zobrazen
- `delta = 6`: prahová hodnota kroku pro potlačení chvění; odfiltrovává drobné otřesy a zabrání častému blikání
- Vrací úklidovou funkci `unmount()`, sloužící k odpojení monitorování posouvání
