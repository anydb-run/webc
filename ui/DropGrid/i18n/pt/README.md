# Menu de ícones com layout automático

Execute `webc add DropGrid`. O botão circular com triângulo expande o painel de ícones, ideal para barras de ferramentas e pop-ups de login. O painel define o número de linhas e colunas com base na largura do contêiner, no espaço disponível na viewport e no rótulo mais longo; a última linha é centralizada. Se a altura for insuficiente, o painel pode ser rolado.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Mais ações', ['Copiar', 'Compartilhar'])
```

- `DropGrid(dom, item_li, cls?)` organiza os ícones usando a largura de `dom`. `cls` define o estilo do botão de ativação; o padrão é `BtnC`.
- Cada item é um array `[callback, classe_do_ícone]`, com o ícone definido por `.CopyIcon > .Ico`. `init(title, label_li)` atualiza simultaneamente o nome de leitura de tela do botão e os textos das opções; painéis já expandidos têm suas dimensões remeidas.
- Use as teclas de direção para navegar entre linhas ou para os lados; Enter executa a ação, e Esc recolhe o painel e devolve o foco ao botão. O componente reutiliza a lógica de posicionamento e fechamento do [DropMenu](https://webc.site/zh/ui/DropMenu). Chame `unmount()` antes de removê-lo.
- Se precisar exibir alguns botões diretamente no exterior, use o [DropBar](https://webc.site/zh/ui/DropBar).
