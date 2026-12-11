# Side Panell lateral

Componente de calaix lateral amb estil glassmorphism que s'extreu, amb desplaçament virtual integrat mitjançant `ui/Scroll`, tancament per màscara, drecera de la tecla Esc i gestos tàctils per tancar-lo en dispositius mòbils.

## Ús

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Contingut del calaix'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Paràmetres

- `dom`：contenidor pare on s'adjunta el node del calaix
- `side`：direcció d'extensió; opcions: `'left'` (per defecte), `'right'`, `'top'` i `'bottom'`
- `render(body, close)`：callback per renderitzar el contingut; pot retornar una funció de neteja
- `onClose`：callback que es dispara en tancar-se

retorna `{ open, close, toggle, isOpen, body, sync, unmount }`.
