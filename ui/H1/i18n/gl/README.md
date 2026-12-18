# Cabeçallo cun título degradado en relevo centrado

Combinación de título principal e subtítulo centrados na parte superior da páxina, que mediante `background-clip: text` e unha sombra interna Crisp logran unha nítida textura de grabado.

## Exemplo de uso

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Biblioteca de compoñentes multiplataforma minimalista')
```

## Parámetros e valores de retorno

- `dom`: nodo anfitrión de montaxe
- `title`: texto do título principal
- `brief`: texto do subtítulo
- Devolve `[setTitle, setBrief, unmount]`: funcións para actualizar o título, actualizar o subtítulo e desmontar/limpar
