# Compoñente lixeiro de consello flotante tipo burbulla con efecto vidro

A burbulla de aviso pódese sitar enriba, debaixo, á esquerda ou á dereita do elemento desencadente. Móstrase ao pasar o rato por riba ou ao ter o foco do teclado, e ocúltase ao facer clic e afastar o rato. Cando sexa preciso manter a burbulla visible ou interactuar co seu contido, chame a `setOpen(true)`; cando remate, chame a `setOpen(false)` para desanclala.

## Puntos clave de integración

Son necesarias dúas funcións de renderizado: unha para crear a zona de activación e outra para o contido da burbulla. Ambas poden devolver unha función de limpeza. No control manual, úsase `setOpen(true, cls)` para abrir a burbulla e aplicar o estilo de estado, `setOpen(false)` para pechala e `unmount()` para liberar ambas as zonas.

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
- `pos`: dirección de aparición. Admite `'top'`, `'bottom'`, `'left'` e `'right'`; o valor predeterminado é `'top'`. Cando se usa `'start'` ou `'end'`, a burbulla cambia automaticamente de lado segundo a dirección de escritura da páxina.
- `cls`: clase adicional engadida ao nodo raíz
- Devolve `[setOpen, unmount]`: `setOpen(open, extra_cls)` úsase para a apertura e peche controlados e para engadir clases de estado (como `'Done'`), mentres que `unmount()` úsase para desmontar e limpar
