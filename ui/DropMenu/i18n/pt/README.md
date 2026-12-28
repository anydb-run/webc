# Menu de ações suspensas

Expanda as ações com o botão triangular. O menu é exibido no nível superior do navegador e pode ser colocado dentro de janelas pop-up ou listas com rolagem. Ele se recolhe automaticamente ao clicar fora do menu ou ao rolar a lista.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Ações adicionais', ['Renomear', 'Criar cópia'])
```

- O `DropMenu` é adequado para operações com texto. Em itens individuais, o ícone e o texto ficam centralizados. Em menus com vários itens, a largura é definida pela linha mais longa e o texto fica alinhado à esquerda.
- Cada item do menu é representado por `[callback, nomeDaClasseDeEstiloDoÍcone?]`. Ao passar um nome de classe, é possível definir o ícone com `.nomeDaClasse > .Ico`.
- O terceiro parâmetro é o nome da classe de estilo do botão de ativação. Por padrão, o `DropMenu` usa `BtnIco`.
- Chame `init(nomeDoMenu, listaDeTextosDosItens)` dentro do callback `$i18n` para alternar o idioma. O botão e o menu compartilham o mesmo nome de acessibilidade e não exibem uma bolha de texto ao passar o mouse.
- Use as teclas de seta para cima e para baixo para abrir o menu ou mover o foco; pressione Enter para executar e Esc para recolher o menu e retornar ao botão de ativação.
- Chame `unmount()` para remover o componente e os listeners.

## Pontos de integração

Primeiro, forneça o callback de clique para cada item e, em seguida, use `init(trigger, label_li)` para definir os nomes do botão e dos itens do menu na mesma ordem. Ao alterar apenas o idioma, basta redefinir os rótulos. Ao desmontar, chame `unmount()`.

## Parâmetros e exportações

- A exportação padrão é `DropMenu(dom, item_li, cls = 'BtnIco')`, que retorna `[init, unmount]`. Cada item é `[pick, iconClass?]`, e `cls` é o nome da classe de estilo do botão de ativação.
- A exportação nomeada `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)` retorna `[init, buttons, unmount]`. `panel_cls` adiciona uma classe ao painel, `fit(menu, width, height)` ajusta o layout da camada flutuante e `nextRow(buttons, index, delta)` lida com a movimentação por teclas de direção em grades de várias linhas.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` recebe um nó de item de menu já criado e retorna `[init, unmount]`. Após a seleção, o menu é primeiro recolhido e, em seguida, `onPick(index)` é chamado, mantendo o redirecionamento nativo do link. Para menus de links externos, você pode usar diretamente o [LinkMenu](https://webc.site/zh/ui/LinkMenu).

O painel de ícones usa o [DropGrid](https://webc.site/zh/ui/DropGrid); para botões compactados automaticamente, use o [DropBar](https://webc.site/zh/ui/DropBar); para indicar o item atual, use o [DropChoice](https://webc.site/zh/ui/DropChoice).
