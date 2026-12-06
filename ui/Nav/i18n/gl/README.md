# Barra de navegación flotante, transparente e anclada na parte superior

Barra de navegación transparente e sen bordes, con ranuras en ambos lados; permite contraerse automaticamente ao desprazarse cara abaixo no contedor de rolagem e reaparecer ao desprazarse cara arriba.

## Exemplo de uso

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Parámetros e valores de retorno

- `dom`: nodo anfitrión onde se monta
- `scroll_view`: contedor opcional para escoitar a rolagem; ao proporcionalo, actívase a contração ao desprazarse cara abaixo e a visualización ao desprazarse cara arriba
- Devolve `[left, right, unmount]`: os contedores das ranuras esquerda e dereita e a función de limpeza para desmontar
