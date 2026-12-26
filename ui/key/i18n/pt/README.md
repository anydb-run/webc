# Detecção do estado de entrada do teclado e acionamento de acessibilidade

Fornece detecção de elementos de entrada editáveis e vinculação de ativação por Enter / Space, para uso em botões personalizados e atalhos globais.

## Pontos-chave de integração

Ao integrar a ativação por teclado em controles personalizados, use `onKeyTap(el, fn)` para vincular as teclas Enter e Espaço e, ao desmontar, execute a função de desvinculação retornada. Botões nativos já possuem comportamento de ativação por teclado. Para atalhos de página, você pode primeiro usar `isEditable(event.target)` para excluir campos de entrada de texto.

## Exemplos de uso

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Interfaces exportadas

- `isEditable(el)`: verifica se o nó é um `INPUT`, `TEXTAREA`, `SELECT` ou uma área editável
- `onKeyTap(el, fn)`: vincula a ativação pelas teclas `Enter` e `Space` a nós que não são botões nativos e retorna a função de desvinculação

## Listas, grades e abas

- `verticalStep(event)` retorna `-1` ao pressionar a tecla para cima e `1` ao pressionar a tecla para baixo.
- `horizontalStep(event, root?)` lida com as teclas esquerda e direita com base na direção de leitura. Por padrão, utiliza a direção do documento; ao passar um contêiner, avalia a direção de layout real do contêiner.
- As duas funções bloqueiam apenas o comportamento padrão das teclas de direção correspondentes. Para outras teclas, teclas pressionadas durante a composição de texto pelo método de entrada e eventos já processados, retornam `0`.
- `cycleIndex(index, delta, size)` percorre os extremos da lista em passos de `1` ou `-1`. Quando nenhum item está selecionado, começa pelo primeiro ou último item; para listas vazias, retorna `-1`.
