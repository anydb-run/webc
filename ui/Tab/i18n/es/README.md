# Componente de cambio de pestañas (con esquinas cóncavas sin costuras y persistencia)

Componente de barra de pestañas multiplataforma que admite el cambio de navegación puro, la renderización personalizada de pestañas y una vista de pestañas con esquinas cóncavas y paneles de contenido de forma fluida.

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
- `item_li`: Array de configuración de pestañas `[[val, label, renderPanel?, labelRender?], ...]`, donde `label` es obligatoriamente una cadena de texto, y `labelRender(btn)` se utiliza para montar contenido personalizado dentro del botón
- `active_val`: valor del elemento seleccionado por defecto
- `onChange(val)`: función de devolución de llamada que se ejecuta cuando cambia el elemento seleccionado
- `store_key`: nombre opcional de la clave para la persistencia en `localStorage`
- Devuelve `[setVal, setLabels, unmount]`: la función para cambiar activamente la pestaña, la función `setLabels([label, ...])` para actualizar el texto de las pestañas por su posición y la función de limpieza
