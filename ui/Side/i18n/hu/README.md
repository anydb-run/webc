# Oldalsó fiókpanel

Üveghatású, előrecsúszó oldalsó fiókkomponens beépített `ui/Scroll` virtuális görgetéssel, maszkos bezárással, Esc gyorsbillentyűvel és mobil csúsztatásos bezárással.

## Beépítés főbb pontjai

Adja át a gazdagépet és a `render(body, close)` függvényt a fiók létrehozásához, majd hívja meg az `open()` függvényt a megjelenítéshez. A `close()` elrejti a fiókot, miközben megőrzi annak tartalmát; az opcionális `onClose()` is végrehajtódik. Végleges eltávolításkor hívja meg az `unmount()` függvényt, amely egyben végrehajtja a tartalom renderelési függvényének visszaadott tisztítási logikáját is.

## Használat

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Fióktartalom'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Paraméterek

- `dom`: a fiókcsomópontot csatoló szülőkonténer
- `render(body, close)`: tartalomrenderelő visszahívás, tisztítófüggvényt adhat vissza
- `side`: kicsúszási irány, választható: `'left'` (alapértelmezett), `'right'`, `'top'`, `'bottom'`
- `onClose`: bezáráskor kiváltott visszahívás

`{ open, close, toggle, isOpen, body, sync, unmount }` objektumot ad vissza.
