# Edite e salve na linha original

O lado esquerdo exibe o nome do campo e o valor atual; em caso de valor nulo, apenas o nome do campo é mostrado. Clique no lápis para expandir o formulário, pressione Enter para salvar ou Esc para cancelar. A validação dos campos é tratada pelo [Input](https://webc.site/zh/ui/Input). Se o envio for rejeitado ou ocorrer uma exceção na requisição, uma mensagem é exibida acima dos botões de ação, mantendo o rascunho para nova tentativa.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('Cidade')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Cidade atual', 'Insira o nome da cidade')
```

- `EditRow(dom, value, editor, onSaved?, render?)` recebe a string atual e o editor. Por padrão, exibe o conteúdo como texto, mas também é possível renderizar avatares ou outros elementos por meio de `render(dom, value)`, retornando opcionalmente uma função de limpeza.
- `editor(form, value)` retorna `[primeiro campo de entrada, submit, unmount]`. Ao enviar, chame `submit()`; em caso de sucesso, retorna a nova string a ser exibida; se rejeitado, retorna `null`; em caso de exceção, a exceção é lançada diretamente. Suporta envio assíncrono, mantendo as entradas após falha.
- `init(title, invalid?, action?)` atualiza o nome do campo, a mensagem de rejeição e a dica do ícone, mantendo o conteúdo em edição. Botões externos também podem chamar `start(button)` para iniciar a edição.
- Após o sucesso, `onSaved(value)` é chamado. Chame `unmount()` para limpar o formulário e o conteúdo exibido; as alterações já enviadas e salvas ainda serão notificadas ao chamador.

## Usar linha de exibição e formulário separadamente

- `editLine(dom, onEdit, pos?)` retorna a linha de exibição. Chame `init(title, value, action)` para atualizar o texto. O `leading` à esquerda pode ser usado para anexar um avatar, enquanto `current` exibe o valor atual. O lápis usa o [Pop](https://webc.site/zh/ui/Pop) para mostrar dicas de ação, posicionadas à esquerda por padrão. Clicar no lápis aciona `onEdit`; ao sair da página, `unmount()` é chamado.
- `editForm(dom, editor, value, onSaved, onCancel)` monta o formulário no contêiner especificado e retorna `[init, unmount]`. Chame `init(invalid)` para definir a mensagem de rejeição. O editor pode receber um terceiro parâmetro para o botão de salvar, com `disabled` definido antes que o conteúdo esteja pronto.
- Para modificar apenas uma linha de texto curto, use diretamente o [InlineEdit](https://webc.site/zh/ui/InlineEdit).
