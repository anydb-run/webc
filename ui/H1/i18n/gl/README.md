# Título centrado cun degradado metálico

Combinación de título grande centrado e subtítulo para a parte superior da páxina, cun delicado degradado de textura metálica e unha tipografía lixeira para o subtítulo.

## Exemplo de uso

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Biblioteca de compoñentes multiplataforma minimalista')
```

## Parámetros e valores de retorno

- `dom`: nodo anfitrión de montaxe
- `title`: texto do título principal
- `brief`: texto do subtítulo
- Devolve `[setTitle, setBrief, unmount]`: funcións para actualizar o título, actualizar o subtítulo e desmontar/limpar
