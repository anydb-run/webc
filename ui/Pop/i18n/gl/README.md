# Compoñente lixeiro de consello flotante tipo burbulla con efecto vidro

Monta burbullas de consello flotantes nas catro direccións (arriba, abaixo, esquerda e dereita) arredor do elemento activador, que aparecen suavemente ao pasar o cursor, ao recibir o foco ou mediante activación controlada.

## Exemplo de uso

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Parámetros e valores de retorno

- `dom`: nodo anfitrión onde se monta
- `triggerRender(trig)`: monta o contido da zona de activación e pode devolver unha función de limpeza
- `popRender(tip)`: monta o contido da burbulla e pode devolver unha función de limpeza
- `pos`: dirección de aparición; admite `'top'`, `'bottom'`, `'left'` e `'right'`; por defecto, `'top'`
- `cls`: clase adicional engadida ao nodo raíz
- Devolve `[setOpen, unmount]`: `setOpen(open, extra_cls)` úsase para a apertura e peche controlados e para engadir clases de estado (como `'Done'`), mentres que `unmount()` úsase para desmontar e limpar
