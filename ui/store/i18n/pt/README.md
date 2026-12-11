# Leitura e gravação de pares chave-valor com persistência local

Encapsulamento seguro da leitura e gravação de strings no `localStorage` do navegador, compatível com SSR ou ambientes sem permissão de armazenamento.

## Exemplo de uso

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Interfaces exportadas

- `storeRead(key)`: lê um valor de string a partir de uma chave; em ambientes sem armazenamento ou quando o valor é nulo, retorna uma string vazia
- `storeWrite(key, val)`: grava um valor de string em uma chave; se `key` estiver vazia ou o ambiente não for compatível, a operação é ignorada silenciosamente
