# Biblioteca minimalista de primitivas nativas de DOM Web

Conjunto de ferramentas nativas do navegador para manipulação de DOM, vinculação de eventos e limpeza idempotente, sem dependências de terceiros, que substitui código boilerplate escrito manualmente e é compatível com testes de DOM headless.

## Pontos-chave de integração

Após criar os nós, use `$on` para salvar a função de desvinculação de cada evento. Use `$un(un_li, onDone)` para combiná-las em uma única função de desinstalação; ao ser executada, libera os recursos em ordem inversa e, em seguida, chama `onDone`. Para substituir uma visualização local, `$unClear(un_li)` limpa apenas a lista atual, permitindo que novas funções continuem sendo coletadas.

## Exemplo de uso

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Confirmar')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Interfaces exportadas

- Criação de nós: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (configura automaticamente `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Leitura e escrita de nós: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$one(root, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Operações em árvore: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(el)`, `$clear(el)`, `$root()`
- Eventos e limpeza: `$on(el, evt, fn, opt)` (suporta mapeamento de `tap -> click` e escuta passiva de rolagem), `$hub(target, evt, fn)` (com base em `WeakMap + Set`, compartilha um único listener nativo por alvo e evento e o desvincula automaticamente quando a contagem chega a zero), `$esc(fn)`, `un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` retorna uma função de desinstalação que pode ser chamada repetidamente. Na primeira desinstalação, as funções de limpeza são executadas em ordem inversa e, em seguida, o nó raiz é removido.
- `$trimChildren(el, count)` mantém os primeiros `count` elementos filhos e remove os excedentes no final. Após a atualização da lista, os nós existentes podem ser reutilizados.
- `$onEsc(el, close, enabled?)` impede a propagação do evento e chama `close()` ao liberar a tecla Esc, ignorando o evento durante a composição de caracteres do método de entrada. Se uma função de verificação for fornecida, o tratamento ocorre apenas se `enabled()` retornar `true`; caso contrário, permite que o nível superior continue respondendo. Retorna a função de desvinculação.
- Importe `resizeBind` por padrão de `dom/resize.js`. `resizeBind(resize, ...el_li)` usa um único `ResizeObserver` para monitorar vários nós e retorna uma função para interromper o monitoramento.
- Importação nomeada de `watchLayout` a partir de `dom/resize.js`. `watchLayout(onChange, ...el_li)` escuta simultaneamente as variações de dimensão dos elementos e o evento de conclusão do carregamento de `document.fonts`, retornando uma função de limpeza idempotente.
- Importação nomeada de `onDetach` e `onLeave` a partir de `dom/detach.js`. `onDetach(el, onRemove)` dispara o callback uma única vez, por meio de um `MutationObserver` de carregamento preguiçoso compartilhado, quando um nó montado é removido do documento; `onLeave(el, onRemove)` combina a desmontagem de nós com o `pagehide` de páginas fora do BFCache, garantindo que seja disparado apenas uma vez.

## Rolagem, espera e fechamento em camadas

- Importa `pointOn` por padrão de `dom/point.js`. `pointOn(document, fn)` assina a movimentação de ponteiro em toda a página. Ao passar um elemento no lugar de `document`, apenas os movimentos sobre esse elemento e seus descendentes são captados. Toda a página compartilha uma única fonte de entrada. Quando o ambiente suporta eventos de ponteiro nativos, apenas um listener é registrado; nos demais, uma camada compartilhada converte uniformemente as entradas de mouse e toque. O callback recebe as mesmas coordenadas, identificador de ponteiro, tipo e elemento de destino. A função retornada pela chamada cancela a assinatura; quando o último assinante é removido, o listener é desregistrado.
- `$lang(el)` lê a etiqueta de idioma do próprio elemento ou do ancestral mais próximo. Quando não há declaração ou a etiqueta está vazia, retorna `undefined`, sendo adequado para passar a um tokenizador.
- `$pointX(rect, event, width = 1)` e `$pointY(rect, event, height = 1)` utilizam diretamente o retângulo já medido, retornando apenas a coordenada horizontal ou vertical, sem reler o layout.
- `$point(el, event, width = 1, height = 1)` converte a posição do ponteiro para `[x, y]` dentro do elemento. Por padrão, retorna a posição relativa; ao fornecer a largura e a altura da imagem original, obtêm-se as coordenadas da imagem. Valores decimais e fora dos limites são mantidos para facilitar cálculos contínuos durante o arrasto.
- `$motionReduce()` retorna um objeto de consulta de mídia para a preferência do sistema "Reduzir efeitos dinâmicos". Leia `.matches` para obter a configuração atual e escute o evento `change` para responder a alterações. Se o ambiente não possuir `matchMedia`, retorna `undefined`.
- `$reveal(view, item, block = 'nearest')` rola apenas o contêiner vertical especificado para trazer a opção atual à área visível. Passar `'center'` centraliza a opção. É adequado para menus, resultados de busca e listas suspensas.
- `$busy(el, active)` define ou remove o atributo `aria-busy`. `$loadBox(host, target?)` adiciona uma animação de espera [Load](https://webc.site/zh/ui/Load) dentro do hospedeiro e retorna o nó de marcador. Por padrão, o nó de marcador é marcado como ocupado; ao fornecer `target`, o contêiner especificado é marcado. Ao final do carregamento, o nó de marcador é removido e `$busy(target, false)` limpa o estado do contêiner externo.
- `$loadWait(task, signal)` exibe um `Load` flutuante enquanto aguarda o módulo de pop-up e retorna o resultado da tarefa original. Antes de usar, importe `../Load/_.js`. A animação é removida quando a tarefa termina ou quando um sinal de cancelamento é recebido. A importação dinâmica ainda será concluída; verifique `signal.aborted` antes de montar o resultado.
- Importe `layerBind` por padrão de `dom/layer.js`. Ao abrir uma camada flutuante, chame `layerBind(mask, close)`; ao fechar ou desinstalar, execute a função de limpeza retornada. [Box](https://webc.site/zh/ui/Box) e [Side](https://webc.site/zh/ui/Side) compartilham a mesma ordem de fechamento; a tecla Esc processa apenas a camada flutuante mais recentemente aberta a cada vez. Omitir `close` bloqueia a camada, evitando o fechamento acidental de camadas inferiores.
