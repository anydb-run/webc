# Subtítulo da sección do anel azul

Título de sección lixeiro cunha marca de anel circular baleiro azul `#0071e3`, que admite a montaxe de ranuras de controis adicionais á dereita.

## Puntos clave da integración

Basta con pasar `O(dom, title)` para xerar o título da sección. Se se necesitan botóns de acción á dereita, proporciónase `rightRender(extra)`, devolvendo a función de desvinculación de eventos como valor de retorno para que o compoñente do título a limpe. Ao actualizar o título con `setTitle(text)`, preserva o contido da dereita.

## Exemplo de uso

```js
const [setTitle, unmount] = O(section_el, 'Documentación do compoñente')
```

## Parámetros e valores de retorno

- `dom`: nodo anfitrión de montaxe
- `title`: texto do título
- `rightRender(extra)`: función opcional de renderización da ranura dereita, que pode devolver unha función de limpeza
- Devolve `[setTitle, unmount]`: función de actualización do título e función de limpeza para a desmontaxe
