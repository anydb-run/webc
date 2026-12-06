# Barra de navegación flotante y transparente para techo

Barra de navegación transparente y sin bordes con ranuras a ambos lados; se contrae automáticamente al desplazarse hacia abajo en el contenedor de scroll y reaparece al desplazarse hacia arriba.

## Ejemplo de uso

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Parámetros y valores de retorno

- `dom`: nodo anfitrión al que se adjunta
- `scroll_view`: contenedor opcional para escuchar el desplazamiento; al pasarlo, se activa la contracción al bajar y la aparición al subir
- Devuelve `[left, right, unmount]`: contenedores para las ranuras izquierda y derecha, y función de limpieza para desmontar
