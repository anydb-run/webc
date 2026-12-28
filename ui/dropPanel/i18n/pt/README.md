# Exibe um painel flutuante próximo ao botão de acionamento e gerencia o momento do fechamento

Reutilizável por Select, SelectSearch, DropMenu e InputDate. Em conjunto com o estilo LgPanel da Lg, unifica bordas, cantos arredondados, fundo e sombras. O painel flutuante utiliza a camada superior do navegador, evitando ser cortado por contêineres com rolagem. O chamador é responsável pelo conteúdo, pelo papel, pelo evento de acionamento e pelo foco após a abertura.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root` contém o botão de acionamento `trigger` e o painel flutuante `menu`. O quarto parâmetro pode especificar o elemento de posicionamento; por padrão, utiliza-se o botão.
- O quinto parâmetro `fit(menu, width, height)` ajusta o tamanho da grade com base na largura da linha externa e na altura disponível, priorizando a exibição na parte superior.
- `isOpen()` consulta o estado. O atributo `aria-expanded` do elemento de acionamento indica o estado expandido; o estilo do painel flutuante pode ser selecionado com `:popover-open`. `position()` reposiciona o painel após alterações no conteúdo.
- `close()` recolhe o painel; `dismiss()` também devolve o foco ao botão. Pressionar Esc equivale a `dismiss()`. O painel é recolhido ao clicar externamente, quando o foco sai, ao rolar o contêiner externo ou ao redimensionar a janela.
- `unmount()` recolhe o painel e limpa os ouvintes; os nós devem ser removidos pelo chamador.
