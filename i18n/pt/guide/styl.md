# Diretrizes de estilo e design contínuo

Com base nos tokens de design [Lg](../../../ui/Lg/), na tela contínua [Bg](../../../ui/Bg/) e no sistema de botões [Btn](../../../ui/Btn/), mantenha os estilos simples e reutilizáveis, sem reescrever manualmente gradientes e dimensões.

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
- Para menus suspensos, use a camada de vidro fosco personalizada `.SelMenu` do [Select](../../../ui/Select/), evitando que o menu nativo preto do navegador `<select>` apareça diretamente e prejudique a qualidade visual.
- Detalhes para dispositivos móveis e alinhamento:
  - No pop-up de busca, o contêiner da lista `.CardLi` e o campo de entrada superior `.SearchHead` devem manter o alinhamento perfeito nas bordas esquerda e direita
  - No mobile, o pop-up de busca deve ser alinhado na parte superior para evitar o teclado virtual, e o tamanho da fonte do campo de entrada não deve ser menor que `16px` para impedir o zoom automático do iOS
  - Em telas estreitas, a grade deve se recolher automaticamente para uma única coluna, garantindo que `scrollWidth <= innerWidth` da página

## 4. Requisitos de escrita em Stylus, fontes e recursos

- É proibido definir `font-family` em componentes comuns e nos arquivos `.styl` de `demo/`; a fonte variável online para todo o site é injetada de forma unificada pelo campo `css:` do [site.nt](../../../site/site.nt) (carregando por padrão a fonte sem-serif `t` e a monoespaçada `c` do pacote `18s`). O [Bg](../../../ui/Bg/) define, via `@layer base`, a fonte global, a herança de fonte para controles de formulário e a classe utilitária monoespaçada `.Mono` (para exibição ou entrada monoespaçada, aplique a classe `Mono` ou use `<code>`/`<pre>`).
- Escreva propriedades CSS padrão; não insira manualmente o prefixo `-webkit-`. Use sempre `px` como unidade de comprimento em estilos (unidades como `rem`, `em`, `pt`, `cm` são proibidas, exceto porcentagem `%` e unidades de viewport `dvh`/`vw`); prefira valores inteiros para dimensões em pixels. O `bun i` instala automaticamente o hook git `pre-commit`, que verifica os arquivos `.styl`/`.css` alterados no commit e sinaliza unidades não conformes.
- O Stylus deve usar apenas indentação básica e variáveis, sendo proibidas funções personalizadas ou mixins complexos.
- Ícones genéricos de seta em zigue-zague, marca de verificação e círculo de limpeza são fornecidos pelo `Lg`, usando respectivamente `var(--ico-chevron)`, `var(--ico-check)` e `var(--ico-clear)`. Ajuste direção, tamanho e cor via CSS. A seta aponta para a direita por padrão; botões de voltar e avançar devem ser adaptados para layouts de direita para a esquerda.
- Ícones estáticos ficam em `ui/<Comp>/svg/`; ícones exclusivos de demonstração ficam em `demo/svg/`. Os estilos referenciam os arquivos via `url('./svg/name.svg')`; ícones coloridos usam `background-image`, e ícones que acompanham a cor do texto usam `mask-image` com `background-color currentColor`. O JS apenas alterna classes ou parâmetros geométricos dinâmicos.

## 5. Compressão e distribuição de SVG

- Ao executar `bun i` neste repositório, o hook `pre-commit` é instalado automaticamente. No commit, o SVGO comprime apenas os SVGs em staging, preservando IDs de elementos e caminhos independentes. Se o mesmo arquivo tiver alterações não em staging, o hook atualiza apenas a área de staging. O SVGO não é executado durante desenvolvimento, build nem em tempo de execução no navegador.
- Refira-se diretamente aos arquivos SVG, sem codificar em Base64 nem escapar manualmente. A ferramenta de build codifica os gráficos inline em Data URL textual, escapando caracteres como `#` em cores e `%` em dimensões, e preservando o `#id` após o nome do arquivo.
- O `webc dl` preserva os arquivos SVG e os caminhos relativos. O `webc pub` insere em linha nos estilos do componente os gráficos exclusivos de um único componente. Quando múltiplos componentes referenciam o mesmo graphic, é gerado um arquivo compartilhado `svg/<hash>.js`, importado pelos componentes envolvidos.
- O site online inliner por padrão SVGs de até 4 KiB; gráficos maiores são emitidos separadamente. Gráficos inline repetidos são reutilizados via variáveis CSS. O app offline empacota os gráficos no `app.js`.
