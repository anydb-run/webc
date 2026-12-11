# Componente de alternância de abas (suporta cantos côncavos suaves e persistência)

Componente de barra de abas multiplataforma, que suporta alternância de navegação pura, abas dinâmicas baseadas em funções e uma visualização de abas com cantos côncavos suaves e painéis de conteúdo.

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

## Parâmetros e valores de retorno

- `dom`: nó anfitrião de montagem
- `item_li`: array de configuração de abas `[[val, label, renderPanel?], ...]`, onde `label` aceita string ou função
- `active_val`: valor do item selecionado por padrão
- `onChange(val)`: callback de alteração do item selecionado
- `store_key`: chave opcional de persistência em `localStorage`
- Retorna `[setVal, setLabels, unmount]`: a função de alternância ativa, a função de atualização local do texto dos rótulos e a função de limpeza
