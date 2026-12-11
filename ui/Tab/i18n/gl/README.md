# Componente de conmutación de pestanas (co soporte de recortes concavos sen costuras e persistencia)

Componente multiplataforma de barra de pestanas que admite conmutación pura de navegación, pestanas dinámicas baseadas en funcións e unha vista de pestanas co recorte concavo sen costura e co painel de contido.

## Exemplo de uso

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

## Parámetros e valores de retorno

- `dom`: nó de montaxe anfitrión
- `item_li`：array de configuración de etiquetas `[[val, label, renderPanel?], ...]`, onde `label` admite cadeas de texto ou funcións
- `active_val`: valor do elemento seleccionado por defecto
- onChange(val): función de retroalimentación ao cambiar o elemento seleccionado
- `store_key`: clave de persistencia opcional en `localStorage`
- Devolve `[setVal, setLabels, unmount]`：función de conmutación activa, función de actualización in situ do texto das etiquetas e función de limpeza
