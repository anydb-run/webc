# Componente de conmutación de pestanas (co soporte de recortes concavos sen costuras e persistencia)

Componente de barra de pestanas multiplataforma que permite a alternancia pura de navegación, o renderizado de pestanas personalizadas e unha vista de pestanas sen costuras con esquinas recortadas e paneis de contido.

Cando só se precise unha barra de etiquetas con guións baixos, utilice [TabLine](https://webc.site/zh/ui/TabLine). Ambos comparten o estado seleccionado e as operacións de teclado. As frechas esquerda e dereita permiten alternar entre as opcións, mentres que `Home` e `End` levan ao inicio e ao final.

## Puntos clave de integración

Cada elemento debe incluír polo menos un valor e unha etiqueta. Se se necesita personalizar o contido, pásanse `renderPanel(panel)` e `labelRender(button)`. `setVal(value)` activa por defecto `onChange(value)` cando cambia o valor; para sincronizar só a interface, utilice `setVal(value, false)`. Ao desmontar, chámase a `unmount()`.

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
- O sexto parámetro `lazy` é `false` por defecto. Ao pasar `true`, `renderPanel` só se executa a primeira vez que se selecciona cada panel; ao saír e volver, consérvase o contido introducido. Se se precisa cargar de forma asíncrona, a función de devolución de chamada do panel pode retornar directamente a función de limpeza de [lazyMount](../lazyMount/).
- Devolve `[setVal, setLabels, unmount]`: función de conmutación activa, función para actualizar o texto das pestanas segundo a súa posición `setLabels([label, ...])` e función de limpeza
