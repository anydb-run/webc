# Escoita de clics fóra do elemento

Escoita os eventos de clic na páxina e activa unha devolución de chamada cando o obxectivo do clic non se atopa dentro do nodo raíz especificado; axeitado para ocultar capas flotantes e menús emerxentes.

## Exemplo de uso

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Parámetros e valores de retorno

- `root`: nodo contedor que define os límites; os clics no seu interior non activarán a devolución de chamada
- `fn(event)`: función de devolución de chamada que se activa ao facer clic fóra da área
- Devolve unha función de limpeza para eliminar a escoita global de clics
