# Barra lateral fixa que ajusta a posição e a altura conforme a navegação superior

Adicione `.DocRail` à barra lateral para posicioná-la lado a lado com o conteúdo principal. Ao rolar a página, a barra lateral permanece abaixo da navegação e pode rolar independentemente se o conteúdo for muito longo.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- Para a navegação de documentos, o índice de artigos e a linha do tempo de blogs, use a lista com rolagem [Scroll](https://webc.site/zh/ui/Scroll), mantendo o título e a barra de filtro fixos no topo. Quando a lista ultrapassar a altura disponível, role a página ou mova o ponteiro para a área do controle deslizante para visualizar a barra de rolagem. Ao alternar entre artigos, o item atual rolará para a área visível.
- `--nav-top` controla a posição de fixação, com um espaço reservado padrão de 82px.
- `--rail-gap` controla o espaço em branco inferior, com um espaço reservado padrão de 20px. A altura máxima é calculada subtraindo essas duas distâncias de `100dvh`.
- [Menu](https://webc.site/zh/ui/Menu) e [Timeline](https://webc.site/zh/ui/Timeline) já incluem o estilo da barra lateral. Para layouts de múltiplas colunas, use em conjunto com o [DocGrid](https://webc.site/zh/ui/DocGrid).
