# Menu suspenso de seleção única com seta

Execute `webc add DropChoice`. Adequado para alternar um modo ao lado de um título fixo. O item atual usa texto azul e uma seta SVG à esquerda; ao reabrir, o foco retorna ao item atual.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Login por celular', ['Login por senha', 'Login por SMS'], 0)
```

- `DropChoice(dom, pick_li, cls?)` recebe os callbacks das opções em sequência; o estilo padrão do botão de acionamento é `BtnIco`.
- `init(title, label_li, index?)` define o nome para leitores de tela, o texto das opções e o índice de seleção a partir de zero. Na primeira vez, a primeira opção é selecionada por padrão. Ao mudar o idioma, omitir o índice preserva a seleção.
- Após a seleção, o menu se fecha e o callback correspondente é chamado. As teclas de seta para cima e para baixo movem o foco; Esc cancela. `unmount()` remove o botão, o painel e os listeners.
- Para operações de uso único, use [DropMenu](https://webc.site/zh/ui/DropMenu); para grade de ícones, use [DropGrid](https://webc.site/zh/ui/DropGrid).
