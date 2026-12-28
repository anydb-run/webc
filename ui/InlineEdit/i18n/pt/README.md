# Editar texto de uma linha no local

Adequado para textos curtos, como nomes de usuário e apelidos. Clique no ícone de lápis ou dê um duplo clique no valor atual para que a caixa de entrada substitua a linha exibida e selecione o texto original. Pressione Enter ou clique no ícone de marca de seleção para salvar, ou pressione Esc ou clique no ícone de X para cancelar. Ao perder o foco, o rascunho será mantido.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('nome de usuário', 'Este nome de usuário já está em uso')
```

- `rename(value)` recebe o texto com espaços em branco no início e no final removidos. Retorna `1` quando a salvagem é bem-sucedida, `0` quando é recusada e lança um erro em caso de falha de rede. Suporta retorno assíncrono.
- Conteúdo em branco não pode ser enviado. Se o conteúdo não mudar, a edição é encerrada diretamente. Em caso de falha na salvagem, a entrada é mantida e pode ser reenviada após as alterações. A função opcional `onSaved(value)` só é chamada quando a alteração é efetivamente bem-sucedida.
- O último parâmetro corresponde ao `autocomplete` da caixa de entrada nativa, com o valor padrão de `off`.
- `init(title, invalid?)` atualiza o rótulo e a mensagem de recusa. Pode ser chamada novamente ao trocar de idioma, mantendo a entrada atual inalterada.
- Botões externos podem chamar `start()` para iniciar a edição. Chame `unmount()` ao sair da página.

Para enviar vários campos de entrada simultaneamente, use `editForm` do [EditRow](https://webc.site/zh/ui/EditRow) para montar o formulário em uma página separada.
