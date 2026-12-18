# Tarxetas e listas de vidro esmerilado sen costuras

Tarxetas de enlace/acción con textura de vidro translúcida e listas de malla adaptativa; ao pasar o rato, aparece unha frecha fina á dereita e admiten resaltado no estado activo.

## Exemplos de uso

```js
const [setList, setActive, unmount] = Card(
  host,
  [['Copy', 'Copiar compoñente cun só clic', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parámetros e exportacións

- Por defecto, exporta `Card(dom, item_li, onPick)`: monta a grella de tarxetas, onde cada elemento é `[name, brief, href?]`, e devolve `[setList, setActive, unmount]`
- Exportación nomeada `cardOne(dom, name, brief, href, onTap)`: monta unha única tarxeta e devolve `unmount()`
