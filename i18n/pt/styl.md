# Diretrizes de estilo e design contínuo

Com base nos tokens de design [Lg](../../ui/Lg/), na tela contínua [Bg](../../ui/Bg/) e no sistema de botões [Btn](../../ui/Btn/), mantenha os estilos simples e reutilizáveis, sem reescrever manualmente gradientes e dimensões.

## 1. Reutilizar componentes de estilo básicos e tokens de variáveis

- Para cores, gradientes e parâmetros de layout reutilizados em vários locais, priorize o uso das variáveis principais definidas de forma concisa em `:root` via `Lg` (com valores padrão de fallback para garantir a visualização independente de cada componente); valores visuais locais usados apenas por um único componente devem ser escritos diretamente no arquivo `_.styl` do componente:
  - Níveis de cor: `var(--c-ink, #111)`, `var(--c-txt, #333)`, `var(--c-sub, #666)`, `var(--c-meta, #86868b)`, `var(--c-line, #00000014)`
  - Destaques e feedback: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Superfícies e títulos: `var(--bg-glass)`, `var(--bg-main)`, `var(--bg-head)`, `var(--sh-head)`
  - Ritmo de layout: `var(--w-max)`, `var(--pad-x)`, `var(--inset-x)`, `var(--sp-sec)`
- Os estilos dos botões devem ser unificados no JS com `import '../Btn/_.js'` e reutilizar os nomes de classe; é proibido redefinir as dimensões e o fundo dos botões em componentes de negócio ou em `demo/_.styl`:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: botões padrão, principal e de alerta
  - `.BtnC`: botões circulares flutuantes de ferramentas com `44x44px` (compartilhados por `Back`, `I18nBtn` e `SearchBtn`)
  - `.BtnIco`: botões de ícone inline com `32x32px` (com `flex-shrink: 0` automático para evitar esmagamento e quebra de linha)
- Para depuração de páginas ou componentes individuais, o fundo deve ser unificado via JS com `import '../Bg/_.js'`, reutilizando a tela contínua de seda e luz suave, sem copiar e colar fundos com gradiente.

## 2. Escopo e prevenção de conflitos de nomes de classe

- Todos os estilos devem ser escritos sob a classe raiz do próprio componente (como `.Card`, `.Tab`, `.Box`).
- É estritamente proibido que os nomes de classe de elementos internos de um componente tenham o mesmo nome que as classes raiz de outros componentes, para evitar interferência de estilos quando montados em conjunto:
  - O contêiner de conteúdo do pop-up `Box` usa `.BoxCard`, para não ter o mesmo nome que `.Card` do componente `Card`
  - A barra de abas `Tab` usa `.TabNav`, para não ter o mesmo nome que `.Nav` do componente `Nav` (evitando herdar `pointer-events: none`)
  - Os itens de demonstração do `Scroll` usam `.Item`, para não ter o mesmo nome que `.Card`
- É proibido usar `@import` entre componentes em `_.styl` ou `demo/_.styl`; os estilos dependentes devem ser importados automaticamente via JS com `import '../Other/_.js'`.

## 3. Detalhes do design de vidro líquido contínuo

- Eliminar o aninhamento de grandes caixas brancas: o conteúdo deve ser disposto diretamente na tela fluida do `Bg`, evitando painéis grandes com fundo branco e barras superiores brancas que atravessam toda a largura.
- Para menus suspensos, use a camada de vidro fosco personalizada `.SelMenu` do [Select](../../ui/Select/), evitando que o menu nativo preto do navegador `<select>` apareça diretamente e prejudique a qualidade visual.
- Detalhes para dispositivos móveis e alinhamento:
  - No pop-up de busca, o contêiner da lista `.CardLi` e o campo de entrada superior `.SearchHead` devem manter o alinhamento perfeito nas bordas esquerda e direita
  - No mobile, o pop-up de busca deve ser alinhado na parte superior para evitar o teclado virtual, e o tamanho da fonte do campo de entrada não deve ser menor que `16px` para impedir o zoom automático do iOS
  - Em telas estreitas, a grade deve se recolher automaticamente para uma única coluna, garantindo que `scrollWidth <= innerWidth` da página

## 4. Requisitos de escrita em Stylus, fontes e recursos

- É proibido definir `font-family` em componentes comuns e nos arquivos `.styl` de `demo/`; a fonte variável online para todo o site é injetada de forma unificada pelo campo `css:` do [site.nt](../../site/site.nt) (carregando por padrão a fonte sem-serif `t` e a monoespaçada `c` do pacote `18s`). O [Bg](../../ui/Bg/) define, via `@layer base`, a fonte global, a herança de fonte para controles de formulário e a classe utilitária monoespaçada `.Mono` (para exibição ou entrada monoespaçada, aplique a classe `Mono` ou use `<code>`/`<pre>`).
- Escreva com propriedades CSS padrão, sem prefixos `-webkit-` manuais; as dimensões em pixels devem, sempre que possível, ser números inteiros em `px`.
- O Stylus deve usar apenas indentação básica e variáveis, sendo proibidas funções personalizadas ou mixins complexos.
- Os ícones dos componentes devem ser colocados em `ui/<Comp>/svg/` e referenciados em `_.styl` com o caminho relativo `./svg/xxx.svg`; os comandos `webc dl` e `webc pub` escanearão, farão o inline ou extrairão e desduplicarão automaticamente.
