# Navegação de abas com aparência personalizável

[Tab](https://webc.site/zh/ui/Tab) e [TabLine](https://webc.site/zh/ui/TabLine) compartilham este conjunto de estados de seleção e operações de teclado. Quando apenas a navegação por abas é necessária, pode-se usar diretamente.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'Dia'], ['week', 'Semana']],
  'day',
  (value, keyboard) => show(value)
)
```

- Cada item consiste, em ordem, no valor, no rótulo e, opcionalmente, em `render(button, label)`. A função de retorno de chamada de renderização pode retornar uma função de limpeza.
- As teclas de seta para a esquerda e a direita alternam ciclicamente, enquanto `Home` e `End` selecionam o primeiro e o último item. Os botões de aba usam `.TabBtn` e recebem `.A` quando selecionados.
- `setVal(value, false)` não aciona o quarto parâmetro `onChange(value, keyboard)` ao alternar. O quinto parâmetro `onSelect(value, index, previous)` é usado para sincronizar a visualização externa e também é executado na inicialização e em alternâncias silenciosas. No primeiro chamado, o índice do item anterior é -1.
- Use `setLabels(labels)` para atualizar os rótulos no local e chame `unmount()` ao desmontar.

## Parâmetros e exportações

- `TabBase(dom, item_li, active_val, onChange, onSelect)` retorna `{ nav, setVal, setLabels, unmount }`. Cada item em `item_li` é `[value, label = '', render?]`, e `render(button, label)` pode retornar uma função de limpeza. Se `active_val` não existir, o primeiro item é selecionado.
- `onChange(value, keyboard)` é acionado quando o usuário alterna, e `keyboard` indica que a alternância foi feita pelo teclado. `onSelect(value, index, previous)` é acionado após a inicialização, a alternância pelo usuário e alternâncias silenciosas; na inicialização, o índice do item anterior é -1.
- `setVal(value, notify = true, keyboard = false)` atualiza o valor selecionado; se `notify` for falso, `onChange` não é chamado. `setLabels(label_li)` atualiza o texto dos rótulos com base no índice, mantendo inalterados os itens não fornecidos.
