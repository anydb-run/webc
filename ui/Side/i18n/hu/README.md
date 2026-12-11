# Oldalsó fiókpanel

Üveghatású, előrecsúszó oldalsó fiókkomponens beépített `ui/Scroll` virtuális görgetéssel, maszkos bezárással, Esc gyorsbillentyűvel és mobil csúsztatásos bezárással.

## Használat

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Fióktartalom'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Paraméterek

- `dom`: a fiókcsomópontot csatoló szülőkonténer
- `side`: kicsúszási irány, választható: `'left'` (alapértelmezett), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: tartalomrenderelő visszahívás, tisztítófüggvényt adhat vissza
- `onClose`: bezáráskor kiváltott visszahívás

`{ open, close, toggle, isOpen, body, sync, unmount }` objektumot ad vissza.
