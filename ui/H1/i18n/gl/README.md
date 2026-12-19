# Cabeçallo cun título degradado en relevo centrado

Combinación de título principal e subtítulo centrados na parte superior da páxina, que mediante `background-clip: text` e unha sombra interna Crisp logran unha nítida textura de grabado.

## Puntos clave de integración

Tras montar, chama a `init(title, brief?)` para establecer de forma sincrónica o título e o subtítulo. Se se omite o segundo parámetro, límpase o subtítulo. Ao cambiar de idioma, mantense o nodo orixinal; ao destruír a páxina, chama a `unmount()`.

## Exemplo de uso

```js
const [init, unmount] = H1(host)
init('WebC', 'Biblioteca minimalista de compoñentes multiplataforma')
```

## Parámetros e valores de retorno

- `dom`: nodo anfitrión de montaxe
- `title`: texto do título principal
- `brief`: texto do subtítulo
- Devolve `[init, unmount]`, que se usa para actualizar o contido e desmontar o compoñente
