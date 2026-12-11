# Contenedor ligero de barras de desplazamiento virtuales superpuestas

Ocultar las barras de desplazamiento nativas y dibujar deslizadores flotantes y arrastrables en ambos ejes, horizontal y vertical.

## Ejemplo de uso

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parámetros y valores de retorno

- `dom`: Nodo anfitrión con altura o anchura fija en el nivel exterior
- `axis`: dirección de desplazamiento, `'v'` (vertical) o `'h'` (horizontal)
- cls: nombre de clase de estilo adicional
- Devuelve `[inner, sync, unmount]`: contenedor de contenido, función para recalcular dimensiones y función de destrucción
