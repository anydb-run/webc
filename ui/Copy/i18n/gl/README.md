# Compoñente de botón de icona para copiar cun só clic (con aviso en burbulla e restablecemento automático)

Ao pasar o rato por riba, móstrase «Copiar». Despois de escribir no portapapeis, móstrase «Copiado»; se o navegador rexeita a escritura, móstrase «Erro ao copiar». O aviso restablece automaticamente ao cabo de dous segundos.

## Puntos clave da integración

Pásalle a función que obtén o texto a `Copy(dom, textGet)`. Por exemplo, para copiar o contido dun campo de entrada, úsase `Copy(dom, () => input.value)`, de modo que o valor actual só se lea ao facer clic. Non é necesario volver montar cando cambie o texto. Ao abandonar a páxina, chama á función de desmontaxe que se devolve.

## Exemplo de uso

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Descrición dos parámetros

- `dom`: nodo obxectivo de montaxe
- `textGet()`：función que le o texto a copiar en cada clic, debe devolver unha cadea de caracteres
- Valor de retorno: función de limpeza `unmount()`, que destrúe os eventos, os temporizadores e a subscrición ao idioma
