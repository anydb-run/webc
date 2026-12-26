# Componente de alternância de abas (suporta cantos côncavos suaves e persistência)

Componente de barra de abas multiplataforma, com suporte a navegação pura, renderização personalizada de abas e visualização de abas com cantos concávicos e painéis de conteúdo integrados.

Quando for necessário apenas uma barra de abas com sublinhados, use o [TabLine](https://webc.site/zh/ui/TabLine). Ambos compartilham o estado de seleção e as operações de teclado. As teclas de seta para esquerda e direita alternam entre as abas em ciclo, enquanto `Home` e `End` movem para o início e o fim, respectivamente.

## Pontos principais de integração

Cada item deve fornecer, no mínimo, um valor e um rótulo. Caso precise personalizar o conteúdo, passe `renderPanel(panel)` e `labelRender(button)`. Ao alterar o valor, `setVal(value)` dispara por padrão o `onChange(value)`; para sincronizar apenas a interface, use `setVal(value, false)`. Ao desmontar, chame `unmount()`.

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
- O sexto parâmetro `lazy` assume `false` por padrão. Ao passar `true`, o `renderPanel` só é executado na primeira vez que cada painel é selecionado; ao alternar e retornar, o conteúdo já digitado é mantido. Para carregamento assíncrono, a função de retorno do painel pode retornar diretamente a função de limpeza do [lazyMount](../lazyMount/).
- Retorna `[setVal, setLabels, unmount]`: função de alternância ativa, função `setLabels([label, ...])` para atualizar o texto das abas por posição e função de limpeza
