# Seletor suspenso para filtrar cartões por tag

Hidrate o menu suspenso `.TagFilter` renderizado diretamente pelo servidor (estrutura DOM do `ui/Select`) em um `Select` interativo. Após selecionar uma tag, oculte os `.TlCard` que não correspondem no escopo, bem como os `.TlYear` sem cartões visíveis.

## Pontos-chave de integração

Passe para `tagFilter(scope)` o nó raiz que contém tanto a barra de filtro quanto os cartões da linha do tempo. O filtro afeta apenas esse contêiner. Vincule a barra principal e a gaveta uma vez cada e, ao destruí-los, chame respectivamente suas funções de limpeza. O segundo parâmetro é opcional e especifica o valor da tag selecionada inicialmente; se omitido, todas as tags ficam selecionadas.

## Exemplo de uso

```js
// O escopo renderizado diretamente na página ou clonado contém .TagFilter e .TlCard[data-tag]
const un = tagFilter(scope)
```

## Convenções

- Os nós de opção são `.Opt[data-val]`; um `data-val` vazio indica "todos". `.OptTxt` exibe o nome da tag, e `.OptMeta` (opcional) mostra a contagem de artigos.
- Os cartões `.TlCard[data-tag]` contêm slugs de tags separados por espaços.
- Retorna uma função de desmontagem; o conteúdo do drawer clonado pode ter a função chamada novamente, com filtragens independentes para cada instância.
