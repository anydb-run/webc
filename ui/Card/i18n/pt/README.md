# Cartões e listas de vidro fosco contínuos

Cartões de links/ações com textura de vidro translúcido e listas em grade adaptáveis; ao passar o mouse, uma seta fina aparece à direita e o estado ativo é destacado.

## Exemplo de uso

```js
const [setList, setActive, unmount] = Card(
  host,
  [['Copy', 'Copiar componente com um clique', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parâmetros e exportações

- Exporta por padrão `Card(dom, item_li, onPick)`: monta a grade de cartões, onde cada item é `[name, brief, href?]`, e retorna `[setList, setActive, unmount]`
- Exportação nomeada `cardOne(dom, name, brief, href, onTap)`: monta um único cartão e retorna `unmount()`
