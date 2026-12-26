# Subtítulo de seção com anel azul

Título de seção leve com marcador de anel azul oco `#0071e3`, suporta a montagem de slots de controles adicionais à direita.

## Pontos-chave de integração

Basta passar `O(dom, title)` para gerar o título da seção. Quando for necessário exibir botões de ação à direita, forneça `rightRender(extra)` e retorne a função de desvinculação de eventos para o componente de título realizar a limpeza. Ao atualizar o título com `setTitle(text)`, o conteúdo da direita será mantido.

## Exemplo de uso

```js
const [setTitle, unmount] = O(section_el, 'Documentação do componente')
```

## Parâmetros e valores de retorno

- `dom`: nó hospedeiro para montagem
- `title`: texto do título
- `rightRender(extra)`: função opcional de renderização do slot direito, pode retornar uma função de limpeza
- Retorna `[setTitle, unmount]`: função de atualização do título e função de limpeza de desmontagem
