# Diálogo modal (admite cuberta, botón de peche e pechar con Esc)

Superposición modal esmerilada centrada, que permite contido de tarxeta personalizado, peche mediante clic na máscara e tecla `Esc`.

## Exemplo de uso

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Contido de aviso')
  $add(card, title)
  return () => {}
})
```

## Descrición dos parámetros

- `render(card, boxClose)`: monta o contido do diálogo e pode devolver unha closure de limpeza
- `dom`: contedor obxectivo de anclaxe, por defecto úsase `$root()`
- `cls`: nomes de clase adicionais engadidos ao nodo raíz `.Box` (p. ex., `Wide` para diálogo amplo)
- `onClose`: callback de notificación tras pechar o diálogo
- `closable`: Indica se se permite pechar mediante a máscara, o botón de peche ou a tecla `Esc`. Valor predeterminado: `true`
