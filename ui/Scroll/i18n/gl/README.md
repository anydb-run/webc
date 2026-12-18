# Contedor lixeiro de superposición virtual de barras de desprazamento

Oculta a barra de desprazamento nativa e debuxa deslizadores flotantes arrastrables nos eixos horizontal e vertical.

## Exemplo de uso

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parámetros e valor de retorno

- `dom`: nodo anfitrión exterior de altura ou ancho fixo
- `axis`: dirección do desplazamento, `'v'` (vertical) ou `'h'` (horizontal)
- `cls`: nome da clase de estilo adicional
- Devolve `[inner, sync, unmount]`：contedor de contido, función de recálculo do tamaño e función de destrución
