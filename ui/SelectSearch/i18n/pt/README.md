# Caixa de seleção suspensa com busca por nome, código abreviado e alias

Insira palavras-chave para filtrar as opções; use as teclas de seta e Enter para confirmar, ou selecione com o mouse ou o toque na tela. Esc cancela a edição e restaura a opção original. Ao sair do campo de entrada, uma correspondência exata é confirmada automaticamente. A camada flutuante usa [dropPanel](https://webc.site/zh/ui/dropPanel) para posicionamento; listas longas reutilizam a barra de rolagem virtual do [Scroll](https://webc.site/zh/ui/Scroll), ajustando a altura conforme o conteúdo após a filtragem.

```js
const city = SelectSearch(form)
city.init('Cidade', [['tokyo', 'Tóquio'], ['paris', 'Paris']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Aeroporto', [
  ['pudong', 'Xangai Pudong', 'PVG', ['Shanghai', 'Pudong']],
  ['haneda', 'Tóquio Haneda', 'HND', ['Tokyo', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` é montado dentro de `dom`. Quando o usuário confirma uma nova opção, `onChange(value)` é chamado. Por padrão, a camada flutuante tem a mesma largura do campo de entrada; também é possível passar uma linha de formulário composta como elemento de alinhamento.
- `init(label, item_li, value?)` atualiza o rótulo e as opções no local. Cada item é `[valor_único, nome, código_abreviado?, lista_de_aliases?]`; todos os campos usam strings, e a lista de aliases é um array de strings. O nome admite correspondência parcial, enquanto o código abreviado e os aliases admitem correspondência por prefixo. Ao definir um código abreviado, ele é exibido após a seleção, com o nome flutuando acima.
- Se `value` for omitido, a seleção atual é mantida; se estiver obsoleto, o primeiro item é selecionado. Uma lista vazia desativa o campo de entrada. Ao atualizar a lista, as palavras-chave em edição são preservadas.
- `input` é o campo de entrada nativo. `getVal()` retorna o valor confirmado; em caso de lista vazia, retorna uma string vazia. `isEditing()` indica se há uma entrada não confirmada no momento.
- `setVal(value, notify = false)` define a opção; por padrão não aciona o callback. Valores inexistentes são ignorados.
- `unmount()` fecha a camada flutuante e limpa os nós, os ouvintes e as assinaturas de idioma.
