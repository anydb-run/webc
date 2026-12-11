# Lectura e escritura de claves-valor persistentes a nivel local

Envolve de maneira segura a lectura e escritura de cadeas en `localStorage` do navegador, con compatibilidade con SSR ou entornos sen permisos de almacenamento.

## Exemplo de uso

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Interfaces exportadas

- `storeRead(key)`：Lé unha clave-valor de tipo cadea; sen entorno de almacenamento ou cun valor baleiro, devolve unha cadea baleira
- `storeWrite(key, val)`：Escribe unha clave-valor de tipo cadea; se `key` é baleira ou o entorno non o admite, omítese silenciosamente
