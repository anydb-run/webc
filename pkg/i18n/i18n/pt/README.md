# @webc.site/i18n

Gerenciamento de estado multilíngue de runtime leve e carregador sob demanda entre Web e [Lynx](https://lynxjs.org/).

Por meio de um barramento de estado em tempo real compartilhado via `globalThis[Symbol.for('webc:i18n')]`, garante que múltiplos componentes importados online ou instâncias de carregamento híbrido sincronizem a troca de idioma em tempo real na aba atual e possam ser propagados para outras abas de mesma origem via `BroadcastChannel`.

## Uso

Demonstração a partir de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js):

```js
import {
  LANG,
  i18nReg,
  i18nReset,
  langConf,
  langSet,
  onLang
} from '@webc.site/i18n'

const PACKS = {
    ['Bem-vindo a', ['Olá,', 0]]
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Configura os idiomas suportados, o idioma inicial e o carregador assíncrono de pacotes de idioma
langConf({
  lang_li: ['zh', 'en'],
  lang: 'zh',
  prod_load: async (code) => PACKS[code]
})

const unWatch = onLang((code) => console.log('lang:', code)),
  unComp = i18nReg(0, ([title, greet]) => {
    console.log(LANG, '->', title, '|', greet('WebC'))
  })

await tick()
// Após a troca de idioma, busca automaticamente o pacote de idioma de destino e reexecuta os callbacks dos componentes ativos
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## Interface

### Variáveis de estado

- `LANG`: exportação somente leitura do código de idioma atualmente ativo
- `LANG_LI`: exportação somente leitura da lista completa de idiomas disponíveis na configuração

### langConf

`langConf(opts)` inicializa ou atualiza a configuração de runtime, aceitando um objeto de configuração nomeado:

- `lang_li`: array de códigos de idiomas disponíveis
- `lang`: idioma inicial forçado; quando omitido, lê sequencialmente `localStorage.L`, `lang_li[0]` ou usa `'zh'` como fallback
- `from_lang`: código do idioma de origem de fallback
- `lang_map`: objeto de mapeamento de códigos de idioma para endereços de pacotes de idioma de produção
- `base`: prefixo de caminho relativo para pacotes de produção, padrão `'/'`
- `dev_base`: prefixo de caminho para busca por componente em modo de desenvolvimento, padrão `'/_i18n/'`
- `prod_load` / `dev_load`: carregadores assíncronos personalizados, adequados para pontes entre threads ou testes em memória

### langSet

`langSet(code)` alterna o idioma atual, atualiza o armazenamento local e sincroniza para outras abas de mesma origem via `BroadcastChannel('webc:lang')`, notificando em seguida todos os assinantes.

### onLang

`onLang(fn)` registra um callback global de mudança de idioma; se `LANG` já estiver inicializado, executa imediatamente uma vez e retorna a função de desvinculação.

### $i18n

Função de marcação de espaço reservado em tempo de compilação. Se chamada diretamente em tempo de execução sem ser reescrita pelo [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile), lança uma exceção.

### Interface de runtime dos artefatos de compilação

As seguintes funções têm chamadas geradas automaticamente pelo plugin de compilação ou pelo empacotador de componentes independentes:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`: vinculagem de carregamento sob demanda autocontida para componentes de exportação independente e URL online; quando `langConf` não é chamado explicitamente, corresponde o idioma inicial sequencialmente a partir de `localStorage.L`, `navigator.language` e `from_lang`, carregando e armazenando em cache o pacote de idioma via `new URL(base_rel + lang + '.js', meta_url)`
- `i18nReg(comp_id, apply)`: vinculagem de ID de componente no modo de pacote inteiro de produção; após buscar o pacote completo, chama `apply` com `bundle_li[comp_id]`, com número sequencial de solicitação para prevenir sobrescrita em desordem em concorrência
- `i18nDev(comp_key, apply)`: em modo de desenvolvimento, busca as entradas de um único componente por `comp_key` e registra um gancho de atualização de número de versão
- `i18nDevDrop(comp_key)`: em modo de desenvolvimento, incrementa o número de versão do componente, limpa o cache desse componente e rebusca imediatamente as entradas atuais
- `devUrl(comp_key, code)`: calcula a URL de solicitação do pacote de desenvolvimento com o parâmetro de invalidação de cache `?v=`
- `i18nApply(code, bundle_li)`: após a thread principal do Lynx receber os dados vindos do plano de fundo, injeta no cache de produção e aplica o idioma
- `i18nReset()`: reseta o cache de runtime, fecha o `BroadcastChannel` e limpa o estado de assinaturas e configuração, para uso em isolamento de testes unitários

### tplBind

Importado de `@webc.site/i18n/tpl.js`:

- `tplBind(entry_li)`: vincula arrays de fragmentos compactos do Lynx (inteiros simples indicam índices de interpolação de parâmetros originais; arrays de um elemento `[idx]` indicam interpolação com escape de HTML) como strings invocáveis ou funções de closure.
