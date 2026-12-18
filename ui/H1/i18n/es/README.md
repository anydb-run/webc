# Encabezado de título centrado con degradado grabado

Combinación de título grande y subtítulo centrados en la parte superior de la página; mediante `background-clip: text` y una sombra interna Crisp se logra una nítida textura de grabado.

## Ejemplo de uso

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Biblioteca de componentes multiplataforma minimalista')
```

## Parámetros y valores de retorno

- `dom`: nodo anfitrión de montaje
- `title`: texto del título principal
- `brief`: texto del subtítulo
- Devuelve `[setTitle, setBrief, unmount]`: funciones de actualización del título, actualización de la descripción y limpieza al desmontar
