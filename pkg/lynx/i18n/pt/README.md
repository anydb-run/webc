# @webc.site/lynx

Biblioteca de encapsulamento da PAPI de Elementos de baixo nível do [Lynx](https://lynxjs.org/) sem React e ponte de i18n dual-thread.

Fornece primitivas de nó com assinatura idêntica à de [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), permitindo que o mesmo código de componente seja compilado diretamente em `main.lynx.bundle` sem camada de runtime de framework.

## Uso

Exemplo extraído de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

```js
import {
  $add,
  $b,
  $cls,
  $div,
  $on,
  $txt,
  eventDispatch
} from '@webc.site/lynx'
import { pageInit, renderFlagSet } from '@webc.site/lynx/page.js'

// Monta a visão do contador multiplataforma na raiz da página Lynx
const mount = (page) => {
  let count = 0
  const box = $div('Counter'),
    btn = $b('Btn'),
    label = $div('Label')

  $txt(btn, 'Add')
  $txt(label, 'Count: 0')
  $add(box, btn, label)
  $add(page, box)

  const unTap = $on(btn, 'tap', () => {
    ++count
    $cls(box, 'Counter Active')
    $txt(label, 'Count: ' + count)
  })

  return () => {
    unTap()
  }
}

export default mount
```

Na inicialização, a thread principal e a thread de fundo podem conectar-se a `mtsI18nBind`, `btsI18nBind` e `eventDispatch` respectivamente, para concluir a renderização e a busca sob demanda:

```js
globalThis.__webcEvent = eventDispatch
```

## API

### Primitivas de Nó e Evento

A entrada padrão exporta o conjunto de primitivas com a mesma assinatura da versão Web:

- Criação de nós: `$new`, `$div`, `$b`, `$span`, `$a` (mapeados para `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) e `$root()`
- Atualização de nós: `$txt(el, text)` (mantém internamente `__CreateText` e `__CreateRawText` via `WeakMap` e consolida na atualização por microtask), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Mecanismo de eventos: `$on(el, evt, fn)` faz multiplexação de `__AddEvent` com base em tokens e conjunto de callbacks (mapeia `click` para `tap`); `eventDispatch(token, evt_data)` é encaminhado pela entrada global para disparar os callbacks registrados
- Compatibilidade de placeholder: `$esc()` retorna uma função de desvinculação no-op, facilitando chamadas incondicionais no código de negócio

### Ciclo de Vida da Página e Atualização

Importar de `@webc.site/lynx/page.js`:

- `pageInit(page)`: registra o nó raiz da página `PAGE` e o identificador `__GetElementUniqueID`
- `renderFlagSet(flag)`: indica se está em fase de renderização síncrona do primeiro frame; durante esse período, nenhuma atualização por microtask adicional é enfileirada
- `flushSchedule()` / `flushNow()`: consolida múltiplas alterações de primitivas DOM via microtask e chama uniformemente `__FlushElementTree`

### Ponte de Pacotes de Linguagem Dual-Thread

Importar de `@webc.site/lynx/bridge.js` (nomes de constantes `MSG_I18N_LOAD` e `MSG_I18N_DATA` definidos em `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: escuta `webc:i18n:data` na thread principal; ao receber um pacote de idioma, grava no cache de runtime e dispara a atualização da página
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: escuta `webc:i18n:load` na thread de fundo; solicita o pacote JSON compacto do idioma correspondente conforme `lang_map` e envia de volta à thread principal

### clipWrite

Importar de `@webc.site/lynx/clip.js`; escreve o conteúdo da área de transferência no host via `globalThis.NativeModules?.bridge?.send('clipboard:write', text)`.

### scrollBind

Importar de `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: define a direção de rolagem do `scroll-view` e oculta a barra de rolagem do sistema; escuta os eventos `scroll` e `contentsizechanged` para sincronizar posição e opacidade do controle deslizante; retorna `[sync, unmount]`.
