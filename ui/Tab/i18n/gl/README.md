# Componente de conmutación de pestanas (co soporte de recortes concavos sen costuras e persistencia)

Componente de barra de pestanas multiplataforma que permite a alternancia pura de navegación, o renderizado de pestanas personalizadas e unha vista de pestanas sen costuras con esquinas recortadas e paneis de contido.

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
- `item_li`: matriz de configuración das pestanas `[[val, label, renderPanel?, labelRender?], ...]`, `label` está fixado como cadea de caracteres, `labelRender(btn)` úsase para montar contido personalizado dentro do botón
- `active_val`: valor do elemento seleccionado por defecto
- onChange(val): función de retroalimentación ao cambiar o elemento seleccionado
- `store_key`: clave de persistencia opcional en `localStorage`
- Devolve `[setVal, setLabels, unmount]`: función de conmutación activa, función para actualizar o texto das pestanas segundo a súa posición `setLabels([label, ...])` e función de limpeza
