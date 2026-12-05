# Componente para alternar entre pestanas (compatible con paneis opcionais e persistencia local)

Componente de barra de pestanas multiplataforma, compatible co cambio entre pestanas de navegación puras e vistas con paneis de contido.

## Exemplo de uso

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

## Parámetros e valores de retorno

- `dom`: nó de montaxe anfitrión
- `item_li`：array de configuración de etiquetas `[[val, label, renderPanel?], ...]`, onde `label` admite cadeas de texto ou funcións
- `active_val`: valor do elemento seleccionado por defecto
- onChange(val): función de retroalimentación ao cambiar o elemento seleccionado
- `store_key`: clave de persistencia opcional en `localStorage`
- `[setVal, unmount]`: función de conmutación activa e función de limpeza
