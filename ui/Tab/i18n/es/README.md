# Componente de cambio de pestañas (con esquinas cóncavas sin costuras y persistencia)

Componente de barra de pestañas multiplataforma que admite el cambio de navegación puro, pestañas dinámicas funcionales y vistas de pestañas con esquinas cóncavas sin costuras y paneles de contenido.

## Ejemplo de uso

```js
const [setVal, setLabels, unmount] = Tab(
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
- Devuelve `[setVal, setLabels, unmount]`: la función para cambiar activamente, la función para actualizar el texto de las etiquetas en su lugar y la función de limpieza.
