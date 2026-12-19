# Panel de conmutación de comandos de múltiples fuentes

Panel de visualización de comandos compuestos que combina `Tab`, `Select`, `Code` y `store`. Permite insertar opciones desplegables en los títulos de las pestañas, vincular en tiempo real la salida de los comandos y persistir las preferencias locales.

## Puntos clave de integración

Cada pestaña debe proporcionar `renderCmd(value)` que devuelva la cadena de comando correspondiente a la opción actual. Si no hay opciones en el desplegable, se pasa una lista vacía. Las pestañas y los desplegables utilizan claves de almacenamiento independientes. Cuando cambian los parámetros externos, se llama a `refresh()` para recalcular el comando; al desmontar, se llama a `unmount()`.

## Ejemplo de uso

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'En línea',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'Local',
      [
        ['bun', 'bun'],
        ['npx', 'npx']
      ],
      (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box',
      'sh',
      'pm_key'
    ]
  ],
  'online',
  'tab_key'
)
```

## Parámetros y valores de retorno

- `dom`: nodo anfitrión donde se adjunta el componente
- `tab_li`: lista de tuplas de pestañas `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, donde `opt_li` es una lista de tuplas `[[value, label, meta?], ...]`
- `active_val`: clave de la pestaña activa por defecto
- `store_key`: clave opcional para persistir la selección de pestañas
- Devuelve `[setLabels, refresh, unmount]`: funciones para actualizar dinámicamente los títulos de las pestañas, forzar la actualización del contenido de los comandos y desmontar y limpiar el componente
