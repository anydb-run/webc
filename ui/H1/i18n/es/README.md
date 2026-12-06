# Encabezado metálico degradado centrado

Combinación de título principal y subtítulo centrados para la parte superior de la página, con un sutil degradado de textura metálica y una tipografía ligera para la descripción.

## Ejemplo de uso

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Biblioteca de componentes multiplataforma minimalista')
```

## Parámetros y valores de retorno

- `dom`: nodo anfitrión de montaje
- `title`: texto del título principal
- `brief`: texto del subtítulo
- Devuelve `[setTitle, setBrief, unmount]`: funciones de actualización del título, actualización de la descripción y limpieza al desmontar
