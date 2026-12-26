# Layout adaptativo da primeira dobra da página inicial

Em telas largas, o título, a descrição e os botões de ação ficam dispostos à esquerda, com o logotipo à direita. Em telas estreitas, o logotipo e o título ficam lado a lado, centralizados, e a descrição e os botões ocupam, cada um, uma linha. Ao alternar entre layouts, os nós existentes e o progresso das animações são preservados.

## Exemplo de integração

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">Um novo paradigma de desenvolvimento para a inteligência artificial</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Todos os componentes</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Documentação</a>
      </div>
    </div>
  </div>
</section>
```

## Pontos de uso

- O componente fornece apenas estilos; não é necessário invocar uma função de montagem. O logotipo pode ser uma imagem ou um contêiner que inclui um canvas. A interação e a limpeza são responsabilidade do utilizador.
- A descrição e a área de ação podem ser omitidas. Em telas estreitas, dois botões têm largura igual e um único botão ocupa toda a área de ação. Textos longos podem quebrar linha.
- No nó raiz, defina `--hero-title` e `--hero-title-sm` para ajustar o tamanho da fonte do título em telas largas e estreitas. O botão principal utiliza `--bg-main`.

## Usar o logotipo da marca

Adicione a classe `Branded` ao nó raiz, use `<h1><span>Nome da marca</span></h1>` para preservar o texto do título e defina `--hero-aspect` como a proporção de aspecto do logotipo. O código-fonte SVG do logotipo é importado via JS `?raw` e passado para o [Word3d](../../../Word3d/i18n/zh/README.md); `--hero-word` não é mais utilizado. Em telas estreitas, subtraia as margens da largura total e divida pela proporção de aspecto do logotipo mais um para obter a altura comum do ícone e do logotipo. Se o ícone tiver margens transparentes uniformes nos quatro lados, use `--hero-inset` para especificar a proporção da margem em cada lado. Em telas amplas, o ícone é dimensionado conforme a altura do conteúdo à esquerda, sendo limitado quando o espaço é insuficiente. Na impressão e no modo de cores forçado, o título original é exibido.

`--hero-wide` e `--hero-narrow` controlam respectivamente a largura máxima da área de texto em telas largas e a de todo o grupo de conteúdo em telas estreitas. A sinopse usa `--hero-ink` e `--hero-edge` para controlar as cores da face e da borda inferior. O template fornece `--hero-chars` no nó raiz como valor inicial da primeira tela, de acordo com o comprimento da tradução atual; ao habilitar `heroView`, também é montado o componente de script puro [textFit](../../../textFit/i18n/zh/README.md), que calcula automaticamente, por meio de medição em *canvas* offscreen e programação dinâmica, a largura `--hero-size` mais ajustada para cada idioma. Caracteres chineses de largura total têm no mínimo 16 pixels; em telas estreitas, o máximo é 22 pixels; em telas largas, 26 pixels. Frases curtas são alinhadas por meio de espaçamento entre caracteres.

Quando o texto precisar acompanhar o movimento do ícone, utilize a estrutura de título do [Logotipo 3D](../../../Word3d/i18n/zh/README.md). A imagem estática de recurso é fornecida pelo [Stage3d](../../../Stage3d/i18n/zh/README.md) via JS e montada sob demanda. O [Texto 3D](../../../Text3d/i18n/zh/README.md) traça as linhas na ordem de leitura, com preenchimento de cores sincronizado com o logotipo. Com os efeitos dinâmicos desativados, o texto original é exibido.
