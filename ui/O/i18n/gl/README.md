# Subtítulo da sección do anel azul

Título de sección lixeiro cunha marca de anel circular baleiro azul `#0071e3`, que admite a montaxe de ranuras de controis adicionais á dereita.

## Exemplo de uso

```js
const [setTitle, unmount] = O(section_el, 'Documentación do compoñente')
```

## Parámetros e valores de retorno

- `dom`: nodo anfitrión de montaxe
- `title`: texto do título
- `rightRender(extra)`: función opcional de renderización da ranura dereita, que pode devolver unha función de limpeza
- Devolve `[setTitle, unmount]`: función de actualización do título e función de limpeza para a desmontaxe
