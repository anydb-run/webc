# Componente de alternância de abas (com suporte a painéis opcionais e persistência local)

Componente de barra de abas multiplataforma, com suporte à alternância de abas de navegação pura e a visões de abas com painéis de conteúdo.

## Exemplo de uso

```js
import Tab from './Tab/_.js'
import { $txt } from '@webc.site/web'

const [setVal, unmount] = Tab(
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
- Retorna `[setVal, unmount]`: função de alternância manual e função de limpeza
