# Caixa de diálogo modal (suporte a sobreposição, botão de fechamento e fechamento com Esc)

Camada modal centralizada com efeito de vidro fosco, suporta conteúdo de cartão personalizado, fechamento por clique no overlay e atalho `Esc`.

## Exemplo de uso

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Conteúdo do aviso')
  $add(card, title)
  return () => {}
})
```

## Descrição dos parâmetros

- `render(card, boxClose)`: anexa o conteúdo da caixa de diálogo e pode retornar uma closure de limpeza
- `dom`: contêiner de destino para anexação, por padrão usa `$root()`
- `cls`: classes adicionais ao nó raiz `.Box` (ex.: `Wide` para caixa de diálogo larga)
- `onClose`: callback de notificação após o fechamento da caixa de diálogo
- `closable`: se permite fechamento por clique no overlay, botão de fechar e `Esc`, padrão `true`
