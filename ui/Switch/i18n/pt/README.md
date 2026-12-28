# Alternar uma configuração

Clique no texto, clique no interruptor ou, após focar, pressione a barra de espaço para alternar. O interruptor usa uma caixa de seleção nativa e suporta envio de formulário, redefinição e operação por teclado.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Avatar já existente')
```

- `Switch(dom, checked, onChange)` vem desativado por padrão. Quando o usuário alterna, a função opcional `onChange(checked)` é chamada, recebendo um valor booleano.
- `init(text)` define o rótulo visível e o nome para leitores de tela. Pode ser chamada novamente ao mudar o idioma, mantendo o estado do interruptor inalterado.
- Use `input.checked` para ler ou definir o estado. Atribuições no código não acionam o callback. Defina `input.disabled = true` para desativar temporariamente o interruptor.
- Chame `unmount()` para remover o nó e os ouvintes de evento.
