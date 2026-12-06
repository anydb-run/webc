# Componente de busca global do panel de comandos

Botón circular de busca con efecto vidro xeados, acompañado dun panel emerxente de filtrado; admite os atallos `/` e `Cmd+K`, a selección mediante as frechas do teclado e un deseño adaptativo ao teclado virtual en dispositivos móbiles.

## Exemplo de uso

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Copiar compoñente cun só clic', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Parámetros e exportacións

- Exportación por defecto `Search(dom, listGet, pop_dom, onPick)`: monta o botón de busca e o atallo global, e devolve `unmount()`
- Exportación nomeada `searchOpen(pop_dom, listGet, onPick, onClose)`: abre directamente o panel de busca e devolve a función para pechalo
- `listGet`: admite un array ou unha función síncrona/asíncrona que devolva unha lista de `[name, brief, href?]`
