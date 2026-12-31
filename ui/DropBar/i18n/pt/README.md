# Barra de botões com ícones adaptativos

Execute `webc add DropBar`. A barra de botões exibe uma linha de ícones circulares em sequência. Quando o espaço é insuficiente, o último espaço exibe um botão triangular; ao clicar, o [DropGrid](https://webc.site/zh/ui/DropGrid) é expandido. Quando o contêiner se alarga, mais botões retornam à linha.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Mais formas de login', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` recebe um contêiner, uma lista de `[callback, classe do ícone]` e uma classe opcional para o estilo da barra de botões. O estilo do ícone, como `.Google > .Ico`, aplica-se tanto à linha quanto ao painel.
- `init(title, label_li, aria_li?)` define o nome de leitura para o botão de expansão, o texto do painel e, opcionalmente, o texto de leitura para os botões na linha. Se o terceiro argumento for omitido, o texto do painel é reutilizado.
- `unmount()` interrompe a escuta de redimensionamento, fecha a camada flutuante e remove os botões.
