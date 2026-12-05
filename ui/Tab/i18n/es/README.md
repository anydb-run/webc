# Componente para cambiar entre pestañas (compatible con paneles opcionales y persistencia local)

Componente de barra de pestañas multiplataforma, compatible tanto con el cambio entre pestañas de navegación puras como con la vista de pestañas que incluye paneles con contenido.

## Ejemplo de uso

```js
import Tab from './Tab/_.js'
import { $txt } from '@webc.site/web'

const [setVal, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## Parámetros y valores de retorno

- `dom`: nodo anfitrión donde se montará el componente
- `item_li`: matriz de configuración de pestañas `[[val, label, renderPanel?], ...]`, donde `label` puede ser una cadena de texto o una función
- `active_val`: valor del elemento seleccionado por defecto
- `onChange(val)`: función de devolución de llamada que se ejecuta cuando cambia el elemento seleccionado
- `store_key`: nombre opcional de la clave para la persistencia en `localStorage`
- devuelve `[setVal, unmount]`: función para cambiar activamente la selección y función de limpieza
