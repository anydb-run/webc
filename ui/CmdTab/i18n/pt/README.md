# Painel de alternância de comandos de múltiplas fontes

Painel de exibição de comandos compostos que combinam `Tab`, `Select`, `Code` e `store`, com suporte a opções suspensas incorporadas nos títulos das abas, sincronização em tempo real da saída dos comandos e persistência das preferências locais.

## Exemplo de uso

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'Online',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'Local',
      [
        ['bun', 'bun'],
        ['npx', 'npx']
      ],
      (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box',
      'sh',
      'pm_key'
    ]
  ],
  'online',
  'tab_key'
)
```

## Parâmetros e valores de retorno

- `dom`：nó hospedeiro para montagem
- `tab_li`: lista de tuplas de abas `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, em que `opt_li` é uma lista de tuplas `[[value, label, meta?], ...]`
- `active_val`：valor da aba ativada por padrão
- `store_key`：chave opcional para persistência da seleção de aba
- Retorna `[setLabels, refresh, unmount]`：funções para atualizar dinamicamente os títulos das abas, forçar a atualização do conteúdo dos comandos e realizar a desmontagem e limpeza
