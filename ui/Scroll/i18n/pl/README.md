# Lekki kontener do nakładania pasków przewijania po obu stronach

Ukryj natywne paski przewijania i narysuj unoszące się suwaki do przeciągania w obu osiach, z kompatybilnością z `scroll-view` w przeglądarkach Web i Lynx.

## Przykład użycia

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametry i wartości zwracane

- `dom`: węzeł nadrzędny o ustalonym wierszku lub szerokości
- `axis`: kierunek przewijania, `'v'` (pionowy) lub `'h'` (poziomy)
- cls: Dodatkowa nazwa klasy stylu
- `[inner, unmount, sync]`: kontener zawartości, funkcja niszczenia oraz funkcja przeliczania rozmiaru
