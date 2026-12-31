# Lectura e escritura de claves-valor persistentes a nivel local

Envolve de maneira segura a lectura e escritura de cadeas en `localStorage` do navegador, con compatibilidade con SSR ou entornos sen permisos de almacenamento.

## Puntos clave de integración

Transmita unha clave de almacenamento non baleira e unha cadea de valores. `storeRead(key)` devolve unha cadea baleira cando non hai rexistros ou o almacenamento non está dispoñible. Cando sexa necesario gardar datos estruturados, a parte chamante debe escoller o método de codificación. Cada compoñente debe empregar claves independentes para evitar sobrescribir as preferencias dos demais.

## Exemplo de uso

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Interfaces exportadas

- `storeRead(key)`：Lé unha clave-valor de tipo cadea; sen entorno de almacenamento ou cun valor baleiro, devolve unha cadea baleira
- `storeWrite(key, val)`：Escribe unha clave-valor de tipo cadea; se `key` é baleira ou o entorno non o admite, omítese silenciosamente
