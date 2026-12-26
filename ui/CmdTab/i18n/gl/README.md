# Panel de conmutación de comandos multifonte

Panel de visualización de comandos compostos que combina `Tab`, `Select`, `Code` e `store`, compatible con opcións desplegables incorporadas nos títulos das pestanas, sincronización en tempo real da saída dos comandos e persistencia das preferencias locais.

## Puntos clave de integración

Cada pestana debe proporcionar `renderCmd(value)`, que devolva a cadea de comandos correspondente á opción actual. Se non hai opcións de menú despregable, pásase unha lista baleira. As pestanas e os menús despregables usan claves de almacenamento independentes. Cando cambian os parámetros externos, chámase a `refresh()` para recalcular os comandos; ao desmontar, chámase a `unmount()`.

## Exemplo de uso

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'En liña',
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

## Parámetros e valores de retorno

- `dom`: nodo anfitrión ao que se acopla
- `tab_li`: lista de tuplas de pestanas `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, onde `opt_li` é unha lista de tuplas `[[value, label, meta?], ...]`
- `active_val`: clave da pestana activada por defecto
- `store_key`: clave opcional para persistir a selección de pestana
- Devolve `[setLabels, refresh, unmount]`: funcións para actualizar dinamicamente os títulos das pestanas, forzar a actualización do contido dos comandos e desanclar e limpar os recursos
