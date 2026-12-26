# Side Panell lateral

Componente de calaix lateral amb estil glassmorphism que s'extreu, amb desplaçament virtual integrat mitjançant `ui/Scroll`, tancament per màscara, drecera de la tecla Esc i gestos tàctils per tancar-lo en dispositius mòbils.

## Punts clau d'integració

Transmet l'amfitrió i `render(body, close)` per crear el calaix, crida `open()` per mostrar-lo. `close()` amaga el calaix i conserva el contingut, i l'opcional `onClose()` s'executa a continuació. Per eliminar-lo de manera permanent, crida `unmount()`, que també executa la lògica de neteja retornada per la funció de renderització del contingut.

## Ús

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Contingut del calaix'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Paràmetres

- `dom`：contenidor pare on s'adjunta el node del calaix
- `render(body, close)`：callback per renderitzar el contingut; pot retornar una funció de neteja
- `side`：direcció d'extensió; opcions: `'left'` (per defecte), `'right'`, `'top'` i `'bottom'`
- `onClose`：callback que es dispara en tancar-se

retorna `{ open, close, toggle, isOpen, body, sync, unmount }`.
