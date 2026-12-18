# Estrutura de alinhamento para layout responsivo de documentos e páginas

Sistema de grade responsivo puramente estilizado, que reutiliza os tokens de layout `Lg` para fornecer a moldura de alinhamento com largura máxima `.PageW`, além das especificações de layout para documentos de três colunas (`.DocGrid`) e demonstrações de duas colunas (`.Col2`).

## Exemplos de uso

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Descrição das classes de estilo

- `.PageW`：Reutiliza `--w-max` (padrão `1360px`) e `--pad-x`, mantendo o alinhamento pixel a pixel com `.Nav` (conteúdos como a barra lateral não precisam mais de compensação com margem negativa)
- `.DocGrid`: As três colunas preenchem toda a `.PageW` (`--w-side` + `minmax(0, 1fr)` + `--w-toc`); em telas estreitas, a `.Toc` do lado direito é automaticamente recolhida em uma única coluna
- `.DocGrid.NoSide`: layout de duas colunas sem a navegação lateral esquerda
- `.DocGrid.NoToc`: Na ausência do índice à direita, libera a coluna direita, permitindo que a área de conteúdo principal utilize a largura restante (compatível com combinações de `.WideSide` e `.NoSide`)
- `.DocGrid.WideSide`: Alarga a coluna esquerda (com `--w-side-wide`, adequado para índices de cartões de linha do tempo); abaixo de `860px`, é recolhida em uma única coluna
- `.Col2`: contêiner de duas colunas de largura igual (usado em conjunto com as subcolunas `.Col`); em telas abaixo de `900px`, é recolhido em uma única coluna
