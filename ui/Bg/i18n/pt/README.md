# Fundo de tela de seda suave e sem costuras

Fornece um fundo de seda suave em cinza-claro com redefinição básica de tipografia, unificado para todo o site, reutilizável em contêineres de tela independentes via `.Bg`.

## Exemplo de uso

```js
const canvas = $div('Bg')
```

## Descrição do estilo

- Em `@layer base`, defina de forma unificada para `html, :host` a fonte variável sem serifa global `t`, a rolagem suave e o ajuste fino de fontes, evitando sobrescrever a prioridade local dos componentes
- Defina automaticamente para `html, body` o fundo fixo do viewport `svg/bg.svg` e a cor de tinta principal `var(--c-ink, #111)`
- Configure de forma unificada a fonte monoespaçada `c` para `code, kbd, samp, pre` e a classe utilitária `.Mono` (incluindo `.Mono > input` / `.Mono > textarea`), e habilite `font-family: inherit` para os controles de formulário
- A classe de estilo `.Bg` pode ser aplicada diretamente ao preenchimento de fundo em blocos locais
