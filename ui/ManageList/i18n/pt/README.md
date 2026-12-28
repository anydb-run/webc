# Lista com prioridade e menu de ações

Exibe os itens em ordem decrescente de prioridade, mantendo a ordem original para itens com a mesma prioridade. Adequado para colocar a conta atual ou o principal contato na primeira linha. A lista original não é modificada.

```js
const unmount = ManageList(
  dom,
  [['Mira', 2], ['Kai', 1]],
  ([, state]) => state,
  ([name], { row, menu }) => {
    const label = $span(),
      init = menu([[() => select(name)]])
    $txt(label, name)
    $add(row, label)
    init(name, ['Selecionar'])
  }
)
```

`render(item, { row, tools, menu, un_li })` é executado uma vez para cada item. Vincule o conteúdo principal a `row` e o avatar ou botões extras a `tools`. A área de ferramentas é omitida automaticamente quando estiver vazia.

`menu([[pick, iconClass?], ...])` utiliza o [DropMenu](https://webc.site/zh/ui/DropMenu). Após a seleção, chama `pick(trigger)`. A função retornada `init(title, label_li)` permite atualizar o texto no local. Adicione ouvintes extras e funções de limpeza de subcomponentes a `un_li`; ao sair da página, chame `unmount()`.

## Parâmetros e exportação

`ManageList(dom, item_li, priority, render)` retorna uma função de desmontagem.

- `dom` é o contêiner de montagem, `item_li` é o array de dados original e `priority(item)` retorna uma prioridade numérica. A ordenação estável é do maior para o menor, e o array original não é modificado.
- `render(item, context)` cria o conteúdo para cada item. `context` inclui `row`, `tools`, `menu` e `un_li`. `row` é o nó da linha principal, `tools` é o nó da área de ferramentas e `un_li` coleta ouvintes e funções de limpeza de subcomponentes.
- `menu(action_li)` cria um menu de ações. Cada item em `action_li` é `[pick, iconClass?]`. Retorna a função de inicialização do DropMenu, `init(title, label_li)`.
