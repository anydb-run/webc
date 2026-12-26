# Barra de pestañas con subrayado corto

Ejecuta `webc add TabLine`. Es ideal para alternar entre varias vistas en la misma área, como «Lecturas recientes» y «Mis favoritos». La pestaña activa se destaca con texto en color oscuro y un subrayado corto. Si necesitas un panel de contenido propio o guardar la selección, puedes usar [Tab](https://webc.site/zh/ui/Tab).

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Historial de lecturas', ['Lecturas recientes', 'Mis favoritos'])
```

- `TabLine(dom, value_li, active_val, onChange)` monta las pestañas en orden; los valores pueden ser números o cadenas. La página debe renderizar por sí misma el contenido inicial.
- `init(title, label_li)` establece de una vez el nombre accesible de la barra de pestañas y el texto de cada elemento. Al cambiar de idioma, vuelve a llamarlo para conservar la selección y el foco.
- Al hacer clic o presionar las teclas de dirección izquierda y derecha, se cambia de pestaña; `Home` y `End` llevan al principio y al final. Cuando el valor seleccionado cambia, se llama a `onChange(value, keyboard)`, sin necesidad de devolver un valor. `keyboard` indica que el cambio se hizo mediante las teclas de dirección o de inicio y fin, lo que resulta útil para restaurar el foco después de reconstruir un formulario.
- `setVal('saved')` realiza un cambio activo; `setVal('saved', false)` solo sincroniza el estado de selección. Al salir de la página, llama a `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) combina este componente con [DropChoice](https://webc.site/zh/ui/DropChoice). El inicio de sesión con contraseña y el de código por SMS comparten una misma pestaña, y el menú desplegable indica el método actual.
