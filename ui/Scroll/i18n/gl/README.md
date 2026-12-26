# Contedor lixeiro de superposición virtual de barras de desprazamento

Oculta a barra de desprazamento nativa e debuxa deslizadores flotantes arrastrables nos eixos horizontal e vertical.

## Puntos clave de integración

Primeiro, reserva ao elemento anfitrión unha altura ou anchura desprazable e, a continuación, vincula o contido secundario ao `inner` devolto. Despois de inserir ou eliminar contido de forma asíncrona, ou cando un elemento pasa de oculto a visible, chama a `sync()` para actualizar a barra de desprazamento. Ao desmontar, limpa primeiro o contido secundario e despois chama a `unmount()`.

## Exemplo de uso

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parámetros e valor de retorno

- `dom`: nodo anfitrión exterior de altura ou ancho fixo
- `axis`: dirección do desplazamento, `'v'` (vertical) ou `'h'` (horizontal)
- `cls` é a clase de estilo adicional. Para listas verticais de altura variable, como os menús desplegables, pódese empregar `Scroll(container, 'v', 'Fit')` e establecer `max-height` no nodo raíz do compoñente de desprazamento, `.Scroll.V.Fit`. Cando hai pouco contido, a altura axústase a este; cando se supera o límite, resérvase automaticamente espazo para a barra de desprazamento.
- Devolve `[inner, sync, unmount]`：contedor de contido, función de recálculo do tamaño e función de destrución
- Se necesitas supervisar o desprazamento, a posición ou a redefinición, utiliza a exportación nomeada `scrollView(inner)` para obter o nodo real de desprazamento.
