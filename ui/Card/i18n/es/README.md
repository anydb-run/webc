# Tarjetas y listas de vidrio esmerilado sin costuras

Tarjetas de enlace/acción con textura de vidrio translúcido y listas de cuadrícula adaptativas; al pasar el cursor, aparece una flecha fina a la derecha y se admite el resaltado en estado activo.

## Puntos clave de integración

Al llamar `Card(dom)` para montar el componente y después usar `init(item_li, index?)` para mostrar enlaces normales, el navegador se encarga de la redirección. Si se pasa `onPick(item, index)`, al hacer clic primero se cambia el elemento seleccionado y luego se entregan el elemento original y su índice a la función de devolución para que la aplicación gestione la navegación. Usa `setActive(-1)` para eliminar el resaltado y, al salir de la página, llama a `unmount()`.

## Ejemplos de uso

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'Copiar componente con un clic', '/Copy']], 0)
```

## Parámetros y exportaciones

- `Card(dom, onPick?)` devuelve `[init, setActive, unmount]`. Cada elemento tiene el formato `[name, brief, href?]`. Si en `init` se omite el índice, se conserva la posición seleccionada siempre que siga siendo válida.
- Exportación nombrada `cardOne(dom, name, brief, href, onTap)`: monta una única tarjeta y devuelve `unmount()`
- `.Card > .Name` utiliza un diseño elástico horizontal con ajuste de línea, lo que permite mostrar etiquetas de estado lado a lado junto al título
- `.Card.Draft`: Variante de borrador, con un borde fino discontinuo de color ámbar y un fondo de vidrio cálido claro, para distinguir las entradas no publicadas en modo de desarrollo
