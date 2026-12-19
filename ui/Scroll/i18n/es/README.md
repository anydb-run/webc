# Contenedor ligero de barras de desplazamiento virtuales superpuestas

Ocultar las barras de desplazamiento nativas y dibujar deslizadores flotantes y arrastrables en ambos ejes, horizontal y vertical.

## Puntos clave de integración

Primero, reserve al contenedor una altura o anchura que permita el desplazamiento y luego asocie el contenido secundario al `inner` devuelto. Tras insertar o eliminar contenido de forma asíncrona, o al pasar de oculto a visible, llame a `sync()` para actualizar la barra de desplazamiento. Al desmontar, primero limpie el contenido secundario y, a continuación, llame a `unmount()`.

## Ejemplo de uso

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parámetros y valores de retorno

- `dom`: Nodo anfitrión con altura o anchura fija en el nivel exterior
- `axis`: dirección de desplazamiento, `'v'` (vertical) o `'h'` (horizontal)
- `cls` es la clase de estilo adicional. Para listas verticales de altura variable, como menús desplegables, puede usar `Scroll(container, 'v', 'Fit')` y establecer `max-height` en el nodo raíz del componente de desplazamiento, `.Scroll.V.Fit`. Si el contenido es escaso, la altura se reduce según su tamaño; si se supera el límite, se reserva automáticamente espacio para la barra de desplazamiento.
- Devuelve `[inner, sync, unmount]`: contenedor de contenido, función para recalcular dimensiones y función de destrucción
- Si necesita escuchar el desplazamiento, la posición o el restablecimiento, utilice la exportación con nombre `scrollView(inner)` para obtener el nodo de desplazamiento real.
