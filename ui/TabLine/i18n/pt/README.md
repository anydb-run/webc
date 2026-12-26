# Barra de abas com sublinhados curtos

Execute `webc add TabLine`. Adequado para alternar entre várias visualizações na mesma área, como "Leituras recentes" e "Meus favoritos". A aba ativa é indicada por texto em tom escuro e um sublinhado curto. Se precisar de um painel de conteúdo próprio ou de salvar a seleção, use [Tab](https://webc.site/zh/ui/Tab).

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Registro de leitura', ['Leituras recentes', 'Meus favoritos'])
```

- `TabLine(dom, value_li, active_val, onChange)` monta as abas em sequência; os valores podem ser números ou strings. A página é responsável por renderizar o conteúdo inicial.
- `init(title, label_li)` define de uma só vez o nome de acessibilidade da barra de abas e os rótulos de cada item. Ao mudar o idioma, chame-a novamente para manter o item selecionado e o foco.
- Altere a aba clicando ou usando as teclas de seta para a esquerda e a direita; `Home` e `End` movem para o início e o fim, respectivamente. Quando o valor selecionado muda, `onChange(value, keyboard)` é chamado, sem necessidade de retornar um valor. `keyboard` indica que a troca foi feita com as teclas de seta ou de início/fim, o que é útil para restaurar o foco após reconstruir um formulário.
- `setVal('saved')` alterna ativamente; `setVal('saved', false)` sincroniza apenas o estado da seleção. Ao sair da página, chame `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) combina este componente com o [DropChoice](https://webc.site/zh/ui/DropChoice). O login por senha e por SMS compartilha a mesma aba, e o menu suspenso indica o método atual.
