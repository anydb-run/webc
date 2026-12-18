# Compoñente de botón de icona para copiar cun só clic (con aviso en burbulla e restablecemento automático)

Control compacto de copia de iconas que, ao pasar o cursor por riba ou facer clic, mostra o estado mediante unha burbulla flotante e se restablece automaticamente ao cabo de dous segundos.

## Exemplo de uso

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Descrición dos parámetros

- `dom`: nodo obxectivo de montaxe
- `textGet()`：función que le o texto a copiar en cada clic, debe devolver unha cadea de caracteres
- Valor de retorno: función de limpeza `unmount()`, que destrúe os eventos, os temporizadores e a subscrición ao idioma
