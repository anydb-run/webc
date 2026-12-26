# Tarxetas e listas de vidro esmerilado sen costuras

Tarxetas de enlace/acción con textura de vidro translúcida e listas de malla adaptativa; ao pasar o rato, aparece unha frecha fina á dereita e admiten resaltado no estado activo.

## Puntos clave de integración

Chama a `Card(dom)` para montar e, a continuación, usa `init(item_li, index?)` para mostrar ligazóns normais; nese caso, o navegador encargarase da redirección. Se se pasa `onPick(item, index)`, ao facer clic primeiro cámbiase o elemento seleccionado e despois pásanse o elemento orixinal e o índice á función de retorno, para que a aplicación xestione a navegación. Usa `setActive(-1)` para eliminar a resaltadura e, ao abandonar a páxina, chama a `unmount()`.

## Exemplos de uso

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'Componte de copia cun só clic', '/Copy']], 0)
```

## Parámetros e exportacións

- `Card(dom, onPick?)` devolve `[init, setActive, unmount]`. Cada elemento é `[name, brief, href?]`. Se `init` omite o índice, mantense a posición seleccionada que aínda sexa válida.
- Exportación nomeada `cardOne(dom, name, brief, href, onTap)`: monta unha única tarxeta e devolve `unmount()`
- `.Card > .Name` emprega unha disposición flex horizontal e permite o salto de liña, para facilitar a mostra en paralelo das etiquetas de estado xunto ao título
- `.Card.Draft`: variante de borrador, cun bordo fino traceado de cor ámbar e un fondo vítreo cálido e pálido, para distinguir entradas non publicadas en modo de desenvolvemento
