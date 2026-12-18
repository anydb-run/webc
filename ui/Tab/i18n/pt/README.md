# Componente de alternância de abas (suporta cantos côncavos suaves e persistência)

Componente de barra de abas multiplataforma, com suporte a navegação pura, renderização personalizada de abas e visualização de abas com cantos concávicos e painéis de conteúdo integrados.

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
- `item_li`: Array de configuração de abas `[[val, label, renderPanel?, labelRender?], ...]`, `label` é fixo como string, `labelRender(btn)` é usado para montar conteúdo personalizado dentro do botão
- `active_val`: valor do item selecionado por padrão
- `onChange(val)`: callback de alteração do item selecionado
- `store_key`: chave opcional de persistência em `localStorage`
- Retorna `[setVal, setLabels, unmount]`: função de alternância ativa, função `setLabels([label, ...])` para atualizar o texto das abas por posição e função de limpeza
