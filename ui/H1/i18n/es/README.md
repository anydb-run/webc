# Encabezado de título centrado con degradado grabado

Combinación de título grande y subtítulo centrados en la parte superior de la página; mediante `background-clip: text` y una sombra interna Crisp se logra una nítida textura de grabado.

## Puntos clave de integración

Tras el montaje, llame a `init(title, brief?)` para establecer de forma síncrona el título y el subtítulo. Si se omite el segundo parámetro, se borrará el subtítulo. Al cambiar de idioma, se conserva el nodo original; al destruir la página, llame a `unmount()`.

## Ejemplo de uso

```js
const [init, unmount] = H1(host)
init('WebC', 'Biblioteca de componentes multiplataforma minimalista')
```

## Parámetros y valores de retorno

- `dom`: nodo anfitrión de montaje
- `title`: texto del título principal
- `brief`: texto del subtítulo
- Devuelve `[init, unmount]`, para actualizar el contenido y desmontar el componente
