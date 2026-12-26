# Estrutura de alinhamento para layout responsivo de documentos e páginas

Sistema de grade responsivo puramente estilizado, que reutiliza os tokens de layout `Lg` para fornecer a moldura de alinhamento com largura máxima `.PageW`, além das especificações de layout para documentos de três colunas (`.DocGrid`) e demonstrações de duas colunas (`.Col2`).

## Pontos-chave de integração

No ponto de entrada da página, importe os estilos e insira os nós existentes na ordem: barra lateral esquerda, corpo principal e índice. Se não houver índice, adicione `NoToc` ao contêiner; se não houver barra lateral, adicione `NoSide`. A alternância entre breakpoints é tratada pelo CSS, sem necessidade de registrar ouvintes de tamanho de janela na página.

## Exemplos de uso

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Descrição das classes de estilo

- `.PageW`：Reutiliza `--w-max` (padrão `1360px`) e `--pad-x`, mantendo o alinhamento pixel a pixel com `.Nav` (conteúdos como a barra lateral não precisam mais de compensação com margem negativa)
- `.DocGrid` faz com que o corpo principal ocupe a largura restante entre as duas barras laterais. A largura máxima da barra lateral é de `236px`, e a do índice é de `216px`, limitadas a `34%` e `24%` da largura do contêiner, respectivamente. Quando a largura da viewport não ultrapassar `1100px`, a `.Toc` à direita é ocultada; quando não ultrapassar `760px`, o layout é reduzido para uma única coluna.
- `.DocGrid.NoSide`: layout de duas colunas sem a navegação lateral esquerda
- `.DocGrid.NoToc`: Na ausência do índice à direita, libera a coluna direita, permitindo que a área de conteúdo principal utilize a largura restante (compatível com combinações de `.WideSide` e `.NoSide`)
- `.DocGrid.WideSide` aumenta a largura máxima da barra lateral para `252px`, adequado para cartões de linha do tempo. Quando a largura da viewport não ultrapassar `1180px`, o índice é ocultado; quando não ultrapassar `860px`, o layout é reduzido para uma única coluna.
- `.Col2` usa Flex para dividir as duas subcolunas `.Col` em larguras iguais. Quando a largura da viewport não ultrapassar `900px`, as duas colunas são dispostas verticalmente.
